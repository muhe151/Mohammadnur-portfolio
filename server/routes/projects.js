import express from 'express'
import Project from '../models/Project.js'
import { requireAuth } from '../middleware/auth.js'

const router = express.Router()

router.get('/', async (_req, res) => res.json(await Project.find().sort('-createdAt')))
router.get('/:id', async (req, res) => {
  const p = await Project.findById(req.params.id)
  if (!p) return res.status(404).json({ message: 'Not found' })
  res.json(p)
})
router.post('/', requireAuth, async (req, res) => {
  const { _id, ...data } = req.body
  const p = await Project.create(data)
  res.status(201).json(p)
})
router.put('/:id', requireAuth, async (req, res) => {
  const { _id, ...data } = req.body
  const p = await Project.findByIdAndUpdate(req.params.id, data, { new: true })
  res.json(p)
})
router.delete('/:id', requireAuth, async (req, res) => {
  await Project.findByIdAndDelete(req.params.id)
  res.json({ ok: true })
})

export default router