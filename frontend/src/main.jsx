import React from 'react'
import { createRoot } from 'react-dom/client'
import { loadContent } from './data/content'
import './styles.css'

const root = createRoot(document.getElementById('root'))
const show = (Page, key) => root.render(<React.StrictMode><Page key={key} /></React.StrictMode>)

async function start() {
  if (window.location.pathname.startsWith('/admin')) {
    // The admin panel loads its own data from the API (see Admin.jsx).
    show((await import('./Admin.jsx')).default, 'admin')
    return
  }
  const App = (await import('./App.jsx')).default
  const pending = loadContent()
  // Wait briefly for the saved content so visitors don't see old text flash.
  // If the server is slow (free hosting wakes up), show the starter content and refresh it when it arrives.
  const fast = await Promise.race([pending, new Promise((r) => setTimeout(() => r('slow'), 2500))])
  show(App, 'first')
  if (fast === 'slow' && (await pending)) show(App, 'live')
}
start()
