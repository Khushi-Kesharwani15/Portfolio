import mongoose from 'mongoose'
import { env } from './env.js'

export async function connectDB() {
  mongoose.set('strictQuery', true)
  try {
    await mongoose.connect(env.mongoUri, { serverSelectionTimeoutMS: 10000 })
    console.log('MongoDB connected')
  } catch (error) {
    console.error('Could not connect to MongoDB:', error.message)
    console.error('Check MONGODB_URI in backend/.env (and Network Access in MongoDB Atlas).')
    process.exit(1)
  }
}
