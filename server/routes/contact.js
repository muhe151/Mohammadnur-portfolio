import express from 'express'
import rateLimit from 'express-rate-limit'
import Message from '../models/Message.js'

const router = express.Router()
const contactLimiter = rateLimit({ windowMs: 60 * 1000, max: 5 })

router.post('/', contactLimiter, async (req, res) => {
  const { name, email, subject, message } = req.body || {}
  if (!name || !email || !subject || !message)
    return res.status(400).json({ message: 'All fields are required' })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return res.status(400).json({ message: 'Invalid email address' })
  if (name.length > 100 || subject.length > 200 || message.length > 5000)
    return res.status(400).json({ message: 'Input too long' })
  await Message.create({ name, email, subject, message })
  res.json({ ok: true })
})

export default router