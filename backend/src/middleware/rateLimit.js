// Small in-memory rate limiter (fine for a single small server).
const hits = new Map()
setInterval(() => {
  const now = Date.now()
  for (const [k, v] of hits) if (!v.some((t) => now - t < 3600e3)) hits.delete(k)
}, 10 * 60e3).unref()

export const rateLimit = (max, windowMs) => (req, res, next) => {
  const key = req.ip + req.path
  const now = Date.now()
  const recent = (hits.get(key) || []).filter((t) => now - t < windowMs)
  if (recent.length >= max) return res.status(429).json({ error: 'Too many requests. Try again later.' })
  recent.push(now)
  hits.set(key, recent)
  next()
}
