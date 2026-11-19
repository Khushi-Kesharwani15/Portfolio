import express from 'express'
import { securityHeaders, cors } from './middleware/security.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'
import authRoutes from './routes/auth.js'
import contentRoutes from './routes/content.js'
import messageRoutes from './routes/messages.js'

export function createApp() {
  const app = express()
  app.disable('x-powered-by')
  app.set('trust proxy', 1) // Render/Railway sit behind a proxy
  app.use(securityHeaders)
  app.use(cors)
  app.use(express.json({ limit: '1mb' }))

  app.get('/', (req, res) => res.json({ name: 'Khushi portfolio API', status: 'ok' }))
  app.get('/api/health', (req, res) => res.json({ status: 'ok' }))
  app.use('/api', authRoutes)
  app.use('/api/content', contentRoutes)
  app.use('/api/messages', messageRoutes)

  app.use(notFound)
  app.use(errorHandler)
  return app
}
