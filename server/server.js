import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import { connectDB } from './config/db.js'
import { apiLimiter } from './middleware/rateLimiter.js'
import authRoutes from './routes/auth.js'
import projectRoutes from './routes/projects.js'
import skillRoutes from './routes/skills.js'
import profileRoutes from './routes/profile.js'
import certificateRoutes from './routes/certificates.js'
import messageRoutes from './routes/messages.js'
import contactRoutes from './routes/contact.js'
import uploadRoutes from './routes/uploads.js'

dotenv.config()
await connectDB()

const app = express()
const __dirname = path.dirname(fileURLToPath(import.meta.url))

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }))
app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(',') || '*' }))
app.use(express.json({ limit: '1mb' }))
app.use(morgan('dev'))

app.use('/uploads', express.static(path.join(__dirname, 'uploads')))
app.use('/api/uploads', uploadRoutes)

app.use('/api', apiLimiter)

app.get('/api/health', (_req, res) => res.json({ ok: true }))
app.use('/api/auth', authRoutes)
app.use('/api/projects', projectRoutes)
app.use('/api/skills', skillRoutes)
app.use('/api/profile', profileRoutes)
app.use('/api/certificates', certificateRoutes)
app.use('/api/messages', messageRoutes)
app.use('/api/contact', contactRoutes)

app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(err.status || 500).json({ message: err.message || 'Server error' })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`))