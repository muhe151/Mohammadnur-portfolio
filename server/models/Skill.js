import mongoose from 'mongoose'

const schema = new mongoose.Schema({
  category: { type: String, required: true },
  items: [{
    name: String,
    level: { type: String, enum: ['Beginner','Intermediate','Advanced','Proficient'], default: 'Intermediate' }
  }]
}, { timestamps: true })

export default mongoose.model('Skill', schema)