import express from 'express'
import { requireAuth } from '../middleware/auth.js'
import { makeUploader } from '../middleware/upload.js'

const router = express.Router()

router.post('/profile', requireAuth, makeUploader('profiles'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' })
  res.json({ url: req.uploadUrl })
})

router.post('/about-photo', requireAuth, makeUploader('about'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' })
  res.json({ url: req.uploadUrl })
})

router.post('/cv', requireAuth, makeUploader('cv'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' })
  res.json({ url: req.uploadUrl })
})

router.post('/project', requireAuth, makeUploader('projects'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' })
  res.json({ url: req.uploadUrl })
})

router.post('/certificate', requireAuth, makeUploader('certificates'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' })
  res.json({ url: req.uploadUrl })
})

export default router
