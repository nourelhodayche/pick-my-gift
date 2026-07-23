const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const crypto = require('crypto')
const prisma = require('../lib/prisma')
const { sendOtpEmail } = require('../lib/mailer')

const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  )
}

const calculateAge = (dateOfBirth) => {
  const birthDate = new Date(dateOfBirth)
  const today = new Date()
  let age = today.getFullYear() - birthDate.getFullYear()
  const m = today.getMonth() - birthDate.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--
  return age
}

// register() gardée pour référence mais non branchée sur une route publique
// (contourne la vérification OTP — voir auth.routes.js)
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' })
    }
    const existingUser = await prisma.user.findUnique({ where: { email } })
    if (existingUser) {
      return res.status(400).json({ message: 'Email already in use' })
    }
    const hashedPassword = await bcrypt.hash(password, 10)
    const user = await prisma.user.create({ data: { name, email, password: hashedPassword } })
    const token = generateToken(user)
    res.status(201).json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

const login = async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json({ message: 'All fields are required' })
    }
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }

    if (!user.password) {
      return res.status(400).json({ message: 'This account uses Google sign-in. Please continue with Google.' })
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }
    const token = generateToken(user)
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

const getMe = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: { id: true, name: true, email: true, role: true, dateOfBirth: true, createdAt: true }
    })
    res.json(user)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

const updateProfile = async (req, res) => {
  try {
    const { name } = req.body
    const user = await prisma.user.update({
      where: { id: req.user.id },
      data: { name },
      select: { id: true, name: true, email: true, role: true }
    })
    res.json(user)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

const sendOtp = async (req, res) => {
  const { name, email, phone, password, dateOfBirth } = req.body

  if (!name || !name.trim()) {
    return res.status(400).json({ error: 'Name is required' })
  }
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Invalid email' })
  }
  if (!phone || phone.trim().length < 9) {
    return res.status(400).json({ error: 'Invalid phone number' })
  }
  if (!password || password.length < 8) {
    return res.status(400).json({ error: 'Password must be at least 8 characters' })
  }
  if (!dateOfBirth || isNaN(new Date(dateOfBirth).getTime())) {
    return res.status(400).json({ error: 'Invalid date of birth' })
  }
  if (calculateAge(dateOfBirth) < 13) {
    return res.status(400).json({ error: 'You must be at least 13 years old' })
  }

  try {
    const existingEmail = await prisma.user.findUnique({ where: { email } })
    if (existingEmail) {
      return res.status(409).json({ error: 'An account with this email already exists' })
    }

    const existingPhone = await prisma.user.findUnique({ where: { phone: phone.trim() } })
    if (existingPhone) {
      return res.status(409).json({ error: 'An account with this phone number already exists' })
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const code = crypto.randomInt(100000, 999999).toString()
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000)

    await prisma.otpCode.deleteMany({ where: { email } })

    await prisma.otpCode.create({
      data: {
        email,
        code,
        name: name.trim(),
        phone: phone.trim(),
        dateOfBirth: new Date(dateOfBirth),
        password: hashedPassword,
        expiresAt
      }
    })

    await sendOtpEmail(email, code)

    return res.status(200).json({ message: 'Code sent' })
  } catch (error) {
    console.error('sendOtp error:', error)
    return res.status(500).json({ error: 'Something went wrong, please try again' })
  }
}

const verifyOtp = async (req, res) => {
  const { email, code } = req.body
  if (!email || !code) {
    return res.status(400).json({ error: 'Email and code are required' })
  }

  try {
    const record = await prisma.otpCode.findFirst({ where: { email, code } })
    if (!record) {
      return res.status(400).json({ error: 'Invalid code' })
    }
    if (record.expiresAt < new Date()) {
      await prisma.otpCode.delete({ where: { id: record.id } })
      return res.status(400).json({ error: 'Code expired, please request a new one' })
    }

    const user = await prisma.user.create({
      data: {
        name: record.name,
        email: record.email,
        phone: record.phone,
        dateOfBirth: record.dateOfBirth,
        password: record.password,
        emailVerified: true
      }
    })

    await prisma.otpCode.delete({ where: { id: record.id } })

    const token = generateToken(user)

    return res.status(200).json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    })
  } catch (error) {
    console.error('verifyOtp error:', error)
    return res.status(500).json({ error: 'Something went wrong, please try again' })
  }
}

const forgotPasswordSend = async (req, res) => {
  const { email } = req.body
 
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Invalid email' })
  }
 
  try {
    const user = await prisma.user.findUnique({ where: { email } })
 
    // On renvoie toujours le même message (existant ou non) pour éviter
    // de révéler quels emails sont enregistrés (bonne pratique sécurité)
    if (user && user.password) {
      const code = crypto.randomInt(100000, 999999).toString()
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000) // 10 minutes
 
      await prisma.passwordResetCode.deleteMany({ where: { email } })
      await prisma.passwordResetCode.create({
        data: { email, code, expiresAt }
      })
 
      await sendOtpEmail(email, code)
    }
 
    return res.status(200).json({ message: 'If an account exists, a code has been sent' })
  } catch (error) {
    console.error('forgotPasswordSend error:', error)
    return res.status(500).json({ error: 'Something went wrong, please try again' })
  }
}
 
// Étape 2 : vérifie le code + met à jour le mot de passe
const forgotPasswordReset = async (req, res) => {
  const { email, code, newPassword } = req.body
 
  if (!email || !code) {
    return res.status(400).json({ error: 'Email and code are required' })
  }
  if (!newPassword || newPassword.length < 8) {
    return res.status(400).json({ error: 'Password must be at least 8 characters' })
  }
 
  try {
    const record = await prisma.passwordResetCode.findFirst({ where: { email, code } })
    if (!record) {
      return res.status(400).json({ error: 'Invalid code' })
    }
    if (record.expiresAt < new Date()) {
      await prisma.passwordResetCode.delete({ where: { id: record.id } })
      return res.status(400).json({ error: 'Code expired, please request a new one' })
    }
 
    const hashedPassword = await bcrypt.hash(newPassword, 10)
    await prisma.user.update({
      where: { email },
      data: { password: hashedPassword }
    })
 
    await prisma.passwordResetCode.delete({ where: { id: record.id } })
 
    return res.status(200).json({ message: 'Password reset successful' })
  } catch (error) {
    console.error('forgotPasswordReset error:', error)
    return res.status(500).json({ error: 'Something went wrong, please try again' })
  }
}

module.exports = { register, login, getMe, updateProfile, sendOtp, verifyOtp , forgotPasswordSend, forgotPasswordReset}