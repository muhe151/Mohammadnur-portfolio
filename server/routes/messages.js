import express from 'express'
import Message from '../models/Message.js'
import { requireAuth } from '../middleware/auth.js'

const router = express.Router()

router.get('/', requireAuth, async (_req, res) => res.json(await Message.find().sort('-createdAt')))
router.delete('/:id', requireAuth, async (req, res) => { await Message.findByIdAndDelete(req.params.id); res.json({ ok: true }) })

export default router