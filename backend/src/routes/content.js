import { Router } from 'express'
import Content from '../models/Content.js'
import { requireAdmin } from '../middleware/auth.js'
import { asyncRoute } from '../utils/asyncRoute.js'
import { cleanContent } from '../utils/sanitize.js'

const router = Router()

// Public: the website reads its content from here.
router.get('/', asyncRoute(async (req, res) => {
  const doc = await Content.findOne({ key: 'main' }).lean()
  res.set('Cache-Control', 'no-cache').json(doc?.data || {})
}))

// Admin only: save edited content.
router.put('/', requireAdmin, asyncRoute(async (req, res) => {
  const body = req.body
  if (!body || typeof body !== 'object' || Array.isArray(body)) return res.status(400).json({ error: 'Invalid content' })
  const data = cleanContent(body)
  // Merge so a partial save can never wipe the other sections.
  const existing = (await Content.findOne({ key: 'main' }).lean())?.data || {}
  await Content.findOneAndUpdate({ key: 'main' }, { data: { ...existing, ...data } }, { upsert: true })
  res.json({ ok: true })
}))

export default router
