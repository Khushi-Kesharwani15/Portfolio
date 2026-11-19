import { Router } from 'express'
import crypto from 'crypto'
import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'
import { rateLimit } from '../middleware/rateLimit.js'

const router = Router()
const digest = (s) => crypto.createHash('sha256').update(String(s)).digest()

// POST /api/login  { password }  ->  { token }   (8 tries per 15 minutes per IP)
router.post('/login', rateLimit(8, 15 * 60e3), (req, res) => {
  const ok = crypto.timingSafeEqual(digest(req.body?.password ?? ''), digest(env.adminPassword))
  if (!ok) return res.status(401).json({ error: 'Wrong password' })
  res.json({ token: jwt.sign({ admin: true }, env.jwtSecret, { expiresIn: '12h' }) })
})

export default router
