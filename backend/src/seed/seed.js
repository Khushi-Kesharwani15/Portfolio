// Usage:  npm run seed          -> fill the database only if it is empty
//         npm run seed:reset    -> overwrite ALL content with the starter content
import mongoose from 'mongoose'
import { connectDB } from '../config/db.js'
import { seedContent } from './seedContent.js'

const force = process.argv.includes('--force')
await connectDB()
const done = await seedContent({ force })
console.log(done ? 'Starter content saved to the database.' : 'Content already exists. Use "npm run seed:reset" to overwrite it.')
await mongoose.disconnect()
