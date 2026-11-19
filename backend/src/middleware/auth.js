import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'

export function requireAdmin(req, res, next) {
  try {
    jwt.verify((req.headers.authorization || '').replace('Bearer ', ''), env.jwtSecret)
    next()
  } catch {
    res.status(401).json({ error: 'Please log in again.' })
  }
}
