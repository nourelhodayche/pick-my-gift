const nodemailer = require('nodemailer')

const transporter = process.env.SMTP_HOST
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    })
  : null

async function sendOtpEmail(to, code) {
  if (!transporter) {
    console.log(`[DEV] Code OTP pour ${to} : ${code}`)
    return
  }

  await transporter.sendMail({
    from: process.env.SMTP_FROM || 'PickMyGift <no-reply@pickmygift.com>',
    to,
    subject: 'Your PickMyGift verification code',
    text: `Your verification code is ${code}. It expires in 5 minutes.`
  })
}

module.exports = { sendOtpEmail }