// Only these top-level sections can be edited from the admin panel.
export const CONTENT_KEYS = ['profile', 'badges', 'about', 'skills', 'projects', 'timeline', 'certifications', 'services']

// Fields that hold links: only http(s), relative paths, #anchors and mailto: are allowed.
const URL_KEYS = new Set(['github', 'live', 'linkedin', 'resume', 'photo', 'image'])
const SAFE_URL = /^(https?:\/\/|\/|#|mailto:)/i

// Recursively cleans admin input: strips Mongo operators ($...), trims huge strings, blocks unsafe links.
export function clean(value, key) {
  if (Array.isArray(value)) return value.map((x) => clean(x, key))
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value)
        .filter(([k]) => !k.startsWith('$') && !k.includes('.'))
        .map(([k, v]) => [k, clean(v, k)]),
    )
  }
  if (typeof value === 'string') {
    const v = value.slice(0, 2000)
    return URL_KEYS.has(key) && v && !SAFE_URL.test(v) ? '' : v
  }
  return typeof value === 'number' || typeof value === 'boolean' ? value : null
}

export function cleanContent(body) {
  const data = {}
  for (const k of CONTENT_KEYS) if (k in body) data[k] = clean(body[k], k)
  return data
}
