import express from 'express'
import Profile from '../models/Profile.js'
import { requireAuth } from '../middleware/auth.js'

const router = express.Router()

router.get('/', async (_req, res) => {
  let p = await Profile.findOne()
  res.json(p || {})
})
router.put('/', requireAuth, async (req, res) => {
  let p = await Profile.findOne()
  if (p) {
    Object.assign(p, req.body)
    await p.save()
  } else {
    p = await Profile.create(req.body)
  }
  res.json(p)
})

export default router