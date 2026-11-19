import { useEffect, useState } from 'react'
import { profile } from '../data/content'
import { Icon, Magnetic } from './ui'

const links = ['home', 'about', 'skills', 'projects', 'experience', 'contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    links.forEach((id) => { const el = document.getElementById(id); el && io.observe(el) })
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])

  return (
    <header className={`nav ${scrolled ? 'compact' : ''}`}>
      <nav className="nav-inner" aria-label="Main">
        <a href="#home" className="logo" aria-label="Home"><span className="logo-mark">KK</span><span className="logo-name">{profile.name}</span></a>
        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <li key={l}><a href={`#${l}`} className={active === l ? 'active' : ''} onClick={() => setOpen(false)}>{l[0].toUpperCase() + l.slice(1)}</a></li>
          ))}
          <li className="nav-resume-m"><a href={profile.resume} download>Resume</a></li>
        </ul>
        <div className="nav-actions">
          <Magnetic><a className="btn btn-small" href={profile.resume} download>Resume <Icon name="download" size={16} /></a></Magnetic>
          <button className="burger" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}><Icon name={open ? 'close' : 'menu'} /></button>
        </div>
      </nav>
    </header>
  )
}
