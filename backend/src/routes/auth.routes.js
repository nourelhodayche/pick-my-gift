const express = require('express')
const router = express.Router()
const { login, getMe, updateProfile, sendOtp, verifyOtp, forgotPasswordReset, forgotPasswordSend } = require('../controllers/auth.controller')
const passport = require('../config/passport')
const { protect } = require('../middleware/auth.middleware')

router.post('/login', login)
router.post('/otp/send', sendOtp)
router.post('/otp/verify', verifyOtp)
router.get('/me', protect, getMe)
router.put('/profile', protect, updateProfile)
router.post('/forgot-password/send', forgotPasswordSend)
router.post('/forgot-password/reset', forgotPasswordReset)

router.get('/google', passport.authenticate('google', {
  scope: ['profile', 'email'],
  session: false,
  prompt: 'select_account'
}))

router.get('/google/callback',
  passport.authenticate('google', { session: false, failureRedirect: `${process.env.FRONTEND_URL}/login` }),
  (req, res) => {
    const { token, user } = req.user
    res.redirect(`${process.env.FRONTEND_URL}/auth/callback?token=${token}&user=${encodeURIComponent(JSON.stringify(user))}`)
  }
)

module.exports = router