import { services } from '../data/content'
import { Heading, Reveal, Icon } from './ui'

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <Heading title="How I can help" sub="Ways we can work together." />
        <div className="services-grid">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 80} className="glass card service">
              <span className="icon-box"><Icon name={s.icon} size={24} /></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
