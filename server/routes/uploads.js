import express from 'express'
import { requireAuth } from '../middleware/auth.js'
import { makeUploader } from '../middleware/upload.js'

const router = express.Router()

router.post('/profile', requireAuth, makeUploader('profiles'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' })
  res.json({ url: `/uploads/profiles/${req.file.filename}` })
})

router.post('/cv', requireAuth, makeUploader('cv'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' })
  res.json({ url: `/uploads/cv/${req.file.filename}` })
})

router.post('/project', requireAuth, makeUploader('projects'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' })
  res.json({ url: `/uploads/projects/${req.file.filename}` })
})

router.post('/certificate', requireAuth, makeUploader('certificates'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' })
  res.json({ url: `/uploads/certificates/${req.file.filename}` })
})

export default router