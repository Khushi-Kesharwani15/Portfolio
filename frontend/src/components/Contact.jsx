import { useState } from 'react'
import { profile } from '../data/content'
import { apiUrl } from '../api'
import { Heading, Reveal, Icon, Magnetic } from './ui'

export default function Contact() {
  const [sent, setSent] = useState('')
  // Sends the message to the backend (visible in /admin > Messages).
  // If the backend is unreachable, it opens the visitor's email app instead.
  const submit = async (e) => {
    e.preventDefault()
    const form = e.target
    const f = new FormData(form)
    const data = { name: f.get('name'), email: f.get('email'), message: f.get('message') }
    try {
      const r = await fetch(apiUrl('/api/messages'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      if (!r.ok) throw new Error()
      form.reset(); setSent('ok')
    } catch {
      // No backend reachable: fall back to the visitor's email app.
      const body = `${data.message}\n\nFrom: ${data.name} (${data.email})`
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio message from ' + data.name)}&body=${encodeURIComponent(body)}`
      setSent('mail')
    }
  }
  const info = [
    ['mail', 'Email', profile.email, `mailto:${profile.email}`],
    ['linkedin', 'LinkedIn', 'khushikesharwani', profile.linkedin],
    ['github', 'GitHub', 'View my code', profile.github],
    ['pin', 'Location', profile.location, null],
  ]
  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal className="glass contact">
          <div className="contact-info">
            <h2>Let's Build Something Amazing</h2>
            <p>Have a project, an opening or just a question? Send a message and I will reply soon.</p>
            <ul>
              {info.map(([ic, label, val, href]) => (
                <li key={label}><span className="icon-box sm"><Icon name={ic} size={18} /></span>
                  <div><small>{label}</small>{href ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{val}</a> : <span>{val}</span>}</div></li>
              ))}
            </ul>
          </div>
          <form onSubmit={submit} className="form">
            <label>Name<input name="name" required autoComplete="name" placeholder="Your name" /></label>
            <label>Email<input name="email" type="email" required autoComplete="email" placeholder="you@example.com" /></label>
            <label>Message<textarea name="message" rows="5" required placeholder="Tell me about your project" /></label>
            <Magnetic><button className="btn btn-primary" type="submit">Send Message <Icon name="send" size={18} /></button></Magnetic>
            <p className="form-note" role="status">{sent === 'ok' ? 'Thanks! Your message has been sent.' : sent === 'mail' ? 'Your email app should open with the message ready to send.' : ''}</p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
