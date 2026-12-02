import mongoose from 'mongoose'

const schema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, default: 'Web Development' },
  description: { type: String, default: '' },
  tech: [String],
  features: [String],
  status: { type: String, default: 'In Progress' },
  image: { type: String, default: '' },
  github: { type: String, default: '' },
  live: { type: String, default: '' }
}, { timestamps: true })

export default mongoose.model('Project', schema)