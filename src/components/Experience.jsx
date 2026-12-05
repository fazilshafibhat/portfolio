import Section from './Section.jsx';
import { experience } from '../data/portfolio.js';

export default function Experience() {
  return (
    <Section id="experience" eyebrow="04. Journey" title="Experience & education">
      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.role + e.company} className="timeline-item">
            <span className="timeline-dot" aria-hidden="true" />
            <div className="card">
              <p className="mono period">{e.period}</p>
              <h3>
                {e.role} <span className="at">@ {e.company}</span>
              </h3>
              <ul className="points">
                {e.points.map((pt) => (
                  <li key={pt} className="muted">
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
