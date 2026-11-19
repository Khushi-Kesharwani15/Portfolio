import { Router } from 'express'
import mongoose from 'mongoose'
import Message from '../models/Message.js'
import { requireAdmin } from '../middleware/auth.js'
import { rateLimit } from '../middleware/rateLimit.js'
import { asyncRoute } from '../utils/asyncRoute.js'

const router = Router()

// Public: contact form (5 messages per hour per IP).
router.post('/', rateLimit(5, 60 * 60e3), asyncRoute(async (req, res) => {
  const { name, email, message } = req.body || {}
  const valid =
    [name, email, message].every((x) => typeof x === 'string' && x.trim()) &&
    name.length <= 100 && email.length <= 200 && message.length <= 3000 &&
    /^\S+@\S+\.\S+$/.test(email)
  if (!valid) return res.status(400).json({ error: 'Please fill in all fields correctly.' })
  await Message.create({ name: name.trim(), email: email.trim(), message: message.trim() })
  res.json({ ok: true })
}))

// Admin only: read and delete messages.
router.get('/', requireAdmin, asyncRoute(async (req, res) => {
  res.json(await Message.find().sort({ createdAt: -1 }).limit(200).lean())
}))

router.delete('/:id', requireAdmin, asyncRoute(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: 'Bad id' })
  await Message.findByIdAndDelete(req.params.id)
  res.json({ ok: true })
}))

export default router
