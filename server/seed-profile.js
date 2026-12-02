import dotenv from 'dotenv'
import mongoose from 'mongoose'
import Profile from './models/Profile.js'
import { connectDB } from './config/db.js'

dotenv.config()
await connectDB()

const existing = await Profile.findOne()
if (existing) {
  console.log('Profile already exists — nothing to do.')
} else {
  await Profile.create({
    name: 'Mohammednur Jemal',
    roles: ['Full-Stack Developer', 'Android Developer', 'Technology Enthusiast'],
    tagline: 'Turning Ideas Into Powerful Digital Solutions.',
    intro: "I'm a passionate software developer building modern web and Android applications.",
    photo: '',
    cvUrl: '',
    available: true,
    location: 'Ethiopia',
    email: 'your.email@example.com',
    github: 'https://github.com/your-username',
    linkedin: 'https://linkedin.com/in/your-username'
  })
  console.log('Profile created.')
}

await mongoose.disconnect()