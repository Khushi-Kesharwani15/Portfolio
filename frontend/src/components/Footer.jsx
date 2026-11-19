import { profile } from '../data/content'
import { Icon } from './ui'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div><strong>{profile.name}</strong><p>{profile.tagline}</p></div>
        <div className="socials">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" /></a>
        </div>
        <small>&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</small>
      </div>
    </footer>
  )
}
