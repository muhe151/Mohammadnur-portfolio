import dotenv from 'dotenv'
import bcrypt from 'bcryptjs'
import mongoose from 'mongoose'
import User from './models/User.js'
import { connectDB } from './config/db.js'

dotenv.config()
await connectDB()

const email = (process.env.ADMIN_EMAIL || 'admin@example.com').toLowerCase()
const password = process.env.ADMIN_PASSWORD || 'ChangeMe123!'

const existing = await User.findOne({ email })
if (existing) {
  console.log('Admin user already exists')
} else {
  await User.create({ email, passwordHash: await bcrypt.hash(password, 10) })
  console.log('Admin user created:', email)
}
await mongoose.disconnect()