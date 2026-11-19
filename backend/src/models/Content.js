import mongoose from 'mongoose'

// One document (key: "main") holds the whole portfolio content.
const contentSchema = new mongoose.Schema(
  { key: { type: String, unique: true, required: true }, data: mongoose.Schema.Types.Mixed },
  { minimize: false, timestamps: true },
)

export default mongoose.model('Content', contentSchema)
