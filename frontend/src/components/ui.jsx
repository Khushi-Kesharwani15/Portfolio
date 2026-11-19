import { useEffect, useRef, useState } from 'react'

const PATHS = {
  github: 'M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21',
  linkedin: 'M4 9h4v11H4z M6 4a2 2 0 100 4 2 2 0 000-4z M10 9h4v1.6c.8-1.2 2-1.9 3.5-1.9 2.5 0 3.5 1.6 3.5 4.3V20h-4v-6c0-1.200-.5-1.800-1.500-1.800S14 12.800 14 14v6h-4z',
  mail: 'M4 6h16v12H4z M4 7l8 6 8-6',
  pin: 'M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.800 7 11 7 11z M12 12a2 2 0 100-4 2 2 0 000 4z',
  arrow: 'M5 12h14 M13 6l6 6-6 6',
  up: 'M7 17L17 7 M8 7h9v9',
  download: 'M12 4v11 M7 11l5 5 5-5 M5 20h14',
  layers: 'M12 3l9 5-9 5-9-5z M3 13l9 5 9-5',
  react: 'M8 6l-5 6 5 6 M16 6l5 6-5 6 M14 4l-4 16',
  server: 'M4 4h16v6H4z M4 14h16v6H4z M8 7h.01 M8 17h.01',
  device: 'M3 5h13v10H3z M7 19h5 M18 9h3v10h-3z',
  menu: 'M4 7h16 M4 12h16 M4 17h16',
  close: 'M6 6l12 12 M18 6L6 18',
  send: 'M21 3L10 14 M21 3l-7 18-4-7-7-4z',
}
export const Icon = ({ name, size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={PATHS[name]} />
  </svg>
)

// Fades content in once, when it scrolls into view.
export function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <Tag ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`} style={{ '--d': `${delay}ms` }}>{children}</Tag>
}

// Pulls the element slightly toward the cursor.
export function Magnetic({ children, strength = 0.25 }) {
  const ref = useRef(null)
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px, ${(e.clientY - r.top - r.height / 2) * strength}px)`
  }
  const leave = () => { ref.current.style.transform = '' }
  return <span ref={ref} className="magnetic" onMouseMove={move} onMouseLeave={leave}>{children}</span>
}

export function Heading({ title, sub }) {
  return (
    <Reveal className="heading">
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </Reveal>
  )
}

export function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (t) => { const p = Math.min((t - t0) / 1200, 1); setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick) }
      requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [to])
  return <span ref={ref}>{n}{suffix}</span>
}

// Soft glow that follows the pointer (hidden on touch devices via CSS).
export function CursorGlow() {
  const ref = useRef(null)
  useEffect(() => {
    const on = (e) => { if (ref.current) ref.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)` }
    window.addEventListener('pointermove', on)
    return () => window.removeEventListener('pointermove', on)
  }, [])
  return <div ref={ref} className="cursor-glow" aria-hidden="true" />
}
