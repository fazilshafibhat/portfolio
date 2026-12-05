import { useMemo, useState } from 'react';
import Section from './Section.jsx';
import { projects } from '../data/portfolio.js';

export default function Projects() {
  // Only offer filters for technologies shared by at least two projects.
  const tags = useMemo(() => {
    const counts = {};
    projects.flatMap((p) => p.tags).forEach((t) => (counts[t] = (counts[t] || 0) + 1));
    return ['All', ...Object.keys(counts).filter((t) => counts[t] > 1)];
  }, []);
  const [filter, setFilter] = useState('All');
  const shown =
    filter === 'All' ? projects : projects.filter((p) => p.tags.includes(filter));

  return (
    <Section id="projects" eyebrow="03. Projects" title="Things I've built">
      <div className="filters" role="tablist">
        {tags.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={filter === t}
            className={`chip chip-btn ${filter === t ? 'active' : ''}`}
            onClick={() => setFilter(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {shown.map((p) => (
          <article key={p.title} className="card project">
            <div className="project-top">
              <span className="folder" aria-hidden="true">❒</span>
              <div className="project-links">
                {p.code && (
                  <a href={p.code} target="_blank" rel="noreferrer">
                    Code
                  </a>
                )}
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer">
                    Live ↗
                  </a>
                )}
              </div>
            </div>
            <h3>
              {p.title}
              {p.featured && <span className="featured">Featured</span>}
            </h3>
            <p className="muted">{p.description}</p>
            <ul className="tags mono">
              {p.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
