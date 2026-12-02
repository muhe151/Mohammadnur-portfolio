import mongoose from 'mongoose'

const schema = new mongoose.Schema({
  title: String,
  issuer: String,
  date: String,
  link: String,
  image: String
}, { timestamps: true })

export default mongoose.model('Certificate', schema)