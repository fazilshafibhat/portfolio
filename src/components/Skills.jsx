import Section from './Section.jsx';
import { skills } from '../data/portfolio.js';

export default function Skills() {
  return (
    <Section id="skills" eyebrow="02. Skills" title="What I work with">
      <div className="skills-grid">
        {skills.map((g) => (
          <div key={g.group} className="card">
            <h3>{g.group}</h3>
            <ul className="chips">
              {g.items.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
