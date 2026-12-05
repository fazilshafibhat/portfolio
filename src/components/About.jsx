import Section from './Section.jsx';
import { about, profile } from '../data/portfolio.js';

export default function About() {
  return (
    <Section id="about" eyebrow="01. About" title="A little about me">
      <div className="about-grid">
        <div className="avatar" aria-hidden="true">
          <span>{profile.initials}</span>
        </div>
        <div>
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 20)} className="muted">
              {p}
            </p>
          ))}
          <div className="stats">
            {about.stats.map((s) => (
              <div key={s.label} className="stat card">
                <strong className="gradient-text">{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
          {profile.resumeUrl && (
            <a href={profile.resumeUrl} className="btn btn-ghost" download={profile.resumeFileName || true}>
              Download resume
            </a>
          )}
        </div>
      </div>
    </Section>
  );
}
