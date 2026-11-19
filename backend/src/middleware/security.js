import { env } from '../config/env.js'

// Basic security headers.
export function securityHeaders(req, res, next) {
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
  })
  next()
}

// CORS: lets the separately hosted frontend (Vercel/Netlify) call this API.
const DEV_ORIGINS = ['http://localhost:5173', 'http://127.0.0.1:5173']
export function cors(req, res, next) {
  const origin = req.headers.origin
  const allowed = [...env.corsOrigins, ...(env.isProd ? [] : DEV_ORIGINS)]
  if (origin && allowed.includes(origin)) {
    res.set({
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Max-Age': '600',
      Vary: 'Origin',
    })
  }
  if (req.method === 'OPTIONS') return res.sendStatus(204)
  next()
}
