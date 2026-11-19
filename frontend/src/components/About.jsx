import { about } from '../data/content'
import { Heading, Reveal, Counter } from './ui'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Heading title="A developer who sweats the details" sub="Where I started, how I work, and what I am aiming for." />
        <div className="about-grid">
          <Reveal className="glass card about-text">
            {about.text.map((t, i) => <p key={i}>{t}</p>)}
          </Reveal>
          <div className="stats">
            {about.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 90} className="glass card stat">
                <b><Counter to={s.value} suffix={s.suffix} /></b><span>{s.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
