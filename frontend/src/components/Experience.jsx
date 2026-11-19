import { timeline, certifications } from '../data/content'
import { Heading, Reveal } from './ui'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container narrow">
        <Heading title="My journey" sub="Education, training and the teams I have worked with." />
        <ol className="timeline">
          {timeline.map((t, i) => (
            <Reveal as="li" key={t.title + t.when} delay={i * 60} className={`t-item ${t.type}`}>
              <span className="t-dot" />
              <div className="glass card">
                <time>{t.when}</time>
                <h3>{t.title}</h3>
                <p className="place">{t.place}</p>
                <p>{t.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <Reveal className="glass card certs">
          <h3>Certifications and workshops</h3>
          <ul>{certifications.map((c) => <li key={c}>{c}</li>)}</ul>
        </Reveal>
      </div>
    </section>
  )
}
