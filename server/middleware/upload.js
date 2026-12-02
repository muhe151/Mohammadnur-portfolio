import multer from 'multer'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const uploadsRoot = path.join(__dirname, '..', 'uploads')

;['profiles', 'cv', 'projects', 'certificates'].forEach(sub => {
  const dir = path.join(uploadsRoot, sub)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
})

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const kind = req.uploadKind || 'misc'
    const dir = path.join(uploadsRoot, kind)
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
    cb(null, dir)
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase()
    const safeBase = path.basename(file.originalname, ext)
      .replace(/[^a-z0-9-_]+/gi, '-')
      .slice(0, 40)
    cb(null, `${Date.now()}-${safeBase}${ext}`)
  }
})

const allowed = {
  profiles: ['image/jpeg', 'image/png', 'image/webp'],
  cv: ['application/pdf'],
  projects: ['image/jpeg', 'image/png', 'image/webp'],
  certificates: ['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
}

export function makeUploader(kind) {
  return (req, res, next) => {
    req.uploadKind = kind
    multer({
      storage,
      limits: { fileSize: 8 * 1024 * 1024 },
      fileFilter: (_req, file, cb) => {
        if (allowed[kind]?.includes(file.mimetype)) cb(null, true)
        else cb(new Error(`Invalid file type for ${kind}. Allowed: ${allowed[kind].join(', ')}`))
      }
    }).single('file')(req, res, (err) => {
      if (err) return res.status(400).json({ message: err.message })
      next()
    })
  }
}