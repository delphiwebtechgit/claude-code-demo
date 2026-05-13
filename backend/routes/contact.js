const express = require('express')
const router  = express.Router()

router.post('/', (req, res) => {
  const { name, email, message } = req.body

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'name, email, and message are required' })
  }

  // Phase 3: wire up nodemailer / SMTP here
  console.log(`Contact form submission from ${name} <${email}>`)

  res.json({ success: true, message: 'Message received. I\'ll get back to you soon!' })
})

module.exports = router
