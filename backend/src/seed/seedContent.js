import fs from 'fs'
import Content from '../models/Content.js'

const file = new URL('./defaultContent.json', import.meta.url)
export const loadDefaultContent = () => JSON.parse(fs.readFileSync(file, 'utf8'))

// Creates the starter content in the database if it is empty (or always, with force = true).
export async function seedContent({ force = false } = {}) {
  const exists = await Content.exists({ key: 'main' })
  if (exists && !force) return false
  await Content.findOneAndUpdate({ key: 'main' }, { data: loadDefaultContent() }, { upsert: true })
  return true
}
