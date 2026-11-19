import { profile, badges } from '../data/content'
import { Icon, Magnetic } from './ui'
import { useState } from 'react'

export default function Hero() {
  const [noPhoto, setNoPhoto] = useState(false)
  const words = ["Hi,", "I'm", profile.first]
  return (
    <section id="home" className="hero">
      <div className="orb orb-a" /><div className="orb orb-b" /><div className="grid-bg" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="pill"><span className="dot" /> Open to new opportunities</p>
          <h1 aria-label={`Hi, I'm ${profile.first}`}>
            {words.map((w, i) => <span className="word" key={i}><span style={{ animationDelay: `${150 + i * 120}ms` }}>{w}&nbsp;</span></span>)}
          </h1>
          <p className="role">{profile.role}</p>
          <p className="lead">{profile.intro}</p>
          <div className="cta-row">
            <Magnetic><a className="btn btn-primary" href="#projects">View My Work <Icon name="arrow" size={18} /></a></Magnetic>
            <Magnetic><a className="btn btn-ghost" href={profile.resume} download>Download Resume <Icon name="download" size={18} /></a></Magnetic>
          </div>
        </div>
        <div className="hero-visual">
          <div className="avatar glass">
            {noPhoto ? <div className="monogram">KK</div> : <img src={profile.photo} alt={`Portrait of ${profile.name}`} onError={() => setNoPhoto(true)} />}
            <div className="avatar-caption"><strong>{profile.name}</strong><span>{profile.location}</span></div>
          </div>
          {badges.map((b, i) => <span key={b} className={`float-badge glass fb-${i}`}>{b}</span>)}
        </div>
      </div>
    </section>
  )
}
