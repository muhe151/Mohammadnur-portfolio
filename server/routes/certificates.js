import express from 'express'
import Certificate from '../models/Certificate.js'
import { requireAuth } from '../middleware/auth.js'

const router = express.Router()

router.get('/', async (_req, res) => res.json(await Certificate.find().sort('-createdAt')))
router.post('/', requireAuth, async (req, res) => res.status(201).json(await Certificate.create(req.body)))
router.put('/:id', requireAuth, async (req, res) => res.json(await Certificate.findByIdAndUpdate(req.params.id, req.body, { new: true })))
router.delete('/:id', requireAuth, async (req, res) => { await Certificate.findByIdAndDelete(req.params.id); res.json({ ok: true }) })

export default router