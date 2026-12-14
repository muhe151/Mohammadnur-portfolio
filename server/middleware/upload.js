import multer from 'multer'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const uploadsRoot = path.join(__dirname, '..', 'uploads')

;['profiles', 'about', 'cv', 'projects', 'certificates'].forEach(sub => {
  const dir = path.join(uploadsRoot, sub)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
})

const localStorage = multer.diskStorage({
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
  about: ['image/jpeg', 'image/png', 'image/webp'],
  cv: ['application/pdf'],
  projects: ['image/jpeg', 'image/png', 'image/webp'],
  certificates: ['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
}

export function makeUploader(kind) {
  return (req, res, next) => {
    req.uploadKind = kind
    const cloudinaryConfigured = process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET
    multer({
      storage: cloudinaryConfigured ? multer.memoryStorage() : localStorage,
      limits: { fileSize: 8 * 1024 * 1024 },
      fileFilter: (_req, file, cb) => {
        if (allowed[kind]?.includes(file.mimetype)) cb(null, true)
        else cb(new Error(`Invalid file type for ${kind}. Allowed: ${allowed[kind].join(', ')}`))
      }
    }).single('file')(req, res, async (err) => {
      if (err) return res.status(400).json({ message: err.message })
      if (!req.file) return next()
      if (!cloudinaryConfigured) {
        req.uploadUrl = `/uploads/${kind}/${req.file.filename}`
        return next()
      }

      try {
        const crypto = await import('crypto')
        const timestamp = Math.floor(Date.now() / 1000)
        // Keep each purpose in a distinct folder so profile and project images
        // cannot overwrite or get confused with one another.
        const folder = `mohammednur-portfolio/${kind}`
        const signatureBase = `folder=${folder}&timestamp=${timestamp}${process.env.CLOUDINARY_API_SECRET}`
        const signature = crypto.createHash('sha1').update(signatureBase).digest('hex')
        const form = new FormData()
        form.append('file', new Blob([req.file.buffer], { type: req.file.mimetype }), req.file.originalname)
        form.append('api_key', process.env.CLOUDINARY_API_KEY)
        form.append('timestamp', String(timestamp))
        form.append('folder', folder)
        form.append('signature', signature)
        const response = await fetch(`https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/auto/upload`, {
          method: 'POST', body: form
        })
        const result = await response.json()
        if (!response.ok) return res.status(502).json({ message: result.error?.message || 'Cloudinary upload failed' })
        req.uploadUrl = result.secure_url
        next()
      } catch (uploadError) {
        next(uploadError)
      }
    })
  }
}
