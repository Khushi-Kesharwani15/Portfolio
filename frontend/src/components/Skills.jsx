import { skills } from '../data/content'
import { Heading, Reveal } from './ui'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Heading title="Tools I build with" sub="The ring around each skill shows how comfortable I am with it day to day." />
        <div className="skills-grid" style={{ '--cols': Math.min(skills.length, 6) }}>
          {skills.map((g, i) => (
            <Reveal key={g.title} delay={i * 70} className="glass card skill-card">
              <h3>{g.title}</h3>
              <ul>
                {g.items.map(([name, lvl]) => (
                  <li key={name}>
                    <span className="ring" style={{ '--p': lvl }} role="img" aria-label={`${name} proficiency ${lvl} percent`}><i>{lvl}</i></span>
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
