import express from 'express'
import Skill from '../models/Skill.js'
import { requireAuth } from '../middleware/auth.js'

const router = express.Router()

router.get('/', async (_req, res) => res.json(await Skill.find()))
router.post('/', requireAuth, async (req, res) => res.status(201).json(await Skill.create(req.body)))
router.put('/:id', requireAuth, async (req, res) => res.json(await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true })))
router.delete('/:id', requireAuth, async (req, res) => { await Skill.findByIdAndDelete(req.params.id); res.json({ ok: true }) })

export default router