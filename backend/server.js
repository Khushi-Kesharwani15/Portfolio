import { env } from './src/config/env.js'
import { connectDB } from './src/config/db.js'
import { seedContent } from './src/seed/seedContent.js'
import { createApp } from './src/app.js'

await connectDB()
if (await seedContent()) console.log('Database was empty: starter content added. Edit it from /admin.')

createApp().listen(env.port, () => console.log(`API running on http://localhost:${env.port}`))
