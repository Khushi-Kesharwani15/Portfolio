import { projects } from '../data/content'
import { Heading, Reveal, Icon } from './ui'

// Generated browser-window preview so the site works without screenshot files.
// To use a real screenshot, add `image: '/shots/name.png'` to a project in content.js.
function Art({ kind }) {
  const bars = {
    dashboard: <><rect x="24" y="64" width="70" height="132" rx="8" className="a1" /><rect x="108" y="64" width="80" height="40" rx="8" className="a2" /><rect x="198" y="64" width="80" height="40" rx="8" className="a2" /><rect x="288" y="64" width="80" height="40" rx="8" className="a2" /><rect x="108" y="116" width="260" height="80" rx="8" className="a1" /><path d="M118 180 L158 150 L198 162 L248 130 L298 146 L358 124" className="line" /></>,
    list: <>{[0, 1, 2, 3].map((i) => <rect key={i} x="24" y={64 + i * 34} width="344" height="26" rx="8" className={i % 2 ? 'a1' : 'a2'} />)}</>,
    shop: <>{[0, 1, 2].map((i) => <g key={i}><rect x={24 + i * 118} y="64" width="108" height="86" rx="10" className="a2" /><rect x={24 + i * 118} y="158" width="70" height="8" rx="4" className="a1" /><rect x={24 + i * 118} y="174" width="40" height="8" rx="4" className="a1" /></g>)}</>,
    code: <>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={24 + (i % 2) * 20} y={66 + i * 26} width={120 + ((i * 53) % 160)} height="10" rx="5" className={i % 2 ? 'a1' : 'a2'} />)}</>,
  }
  return (
    <svg viewBox="0 0 392 210" className="art" role="img" aria-label="Project preview">
      <rect width="392" height="210" rx="14" className="art-bg" />
      <circle cx="22" cy="20" r="5" fill="#ff6b6b" /><circle cx="40" cy="20" r="5" fill="#ffd166" /><circle cx="58" cy="20" r="5" fill="#6ee7a8" />
      <rect x="24" y="36" width="344" height="1" className="a1" />
      {bars[kind]}
    </svg>
  )
}

function Card({ p, i }) {
  const tilt = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
    e.currentTarget.style.setProperty('--rx', `${-y * 5}deg`); e.currentTarget.style.setProperty('--ry', `${x * 6}deg`)
    e.currentTarget.style.setProperty('--px', `${x * -14}px`); e.currentTarget.style.setProperty('--py', `${y * -14}px`)
  }
  const reset = (e) => ['--rx', '--ry', '--px', '--py'].forEach((k) => e.currentTarget.style.removeProperty(k))
  return (
    <Reveal delay={i * 80} className={p.featured ? 'span-2' : ''}>
      <article className={`project glass ${p.featured ? 'featured' : ''}`} onMouseMove={tilt} onMouseLeave={reset}>
        <div className="shot">{p.image ? <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" /> : <Art kind={p.kind} />}</div>
        <div className="project-body">
          {p.featured && <span className="pill small">Featured project</span>}
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          <div className="cta-row">
            <a className="btn btn-ghost btn-small" href={p.github} target="_blank" rel="noreferrer"><Icon name="github" size={16} /> GitHub</a>
            <a className="btn btn-primary btn-small" href={p.live} target="_blank" rel="noreferrer">Live Demo <Icon name="up" size={16} /></a>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <Heading title="Selected work" sub="Products I have designed and built, from interface to API." />
        <div className="projects-grid">{projects.map((p, i) => <Card key={p.title} p={p} i={i} />)}</div>
      </div>
    </section>
  )
}
