import mongoose from 'mongoose'

const schema = new mongoose.Schema({
  name: String,
  roles: [String],
  tagline: String,
  intro: String,
  photo: String,
  aboutPhoto: String,
  cvUrl: String,
  available: { type: Boolean, default: true },
  location: String,
  email: String,
  github: String,
  linkedin: String,
  twitter: String,
  facebook: String,
  instagram: String,
  telegram: String,
  youtube: String,
  tiktok: String
}, { timestamps: true })

export default mongoose.model('Profile', schema)
