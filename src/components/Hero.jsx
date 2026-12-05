import { useEffect, useState } from 'react';
import { profile } from '../data/portfolio.js';

function useTypewriter(text, speed = 70) {
  const [out, setOut] = useState('');
  useEffect(() => {
    let i = 0;
    setOut('');
    const id = setInterval(() => {
      i += 1;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return out;
}

export default function Hero() {
  const typed = useTypewriter(profile.headline || profile.role, 45);

  return (
    <section id="top" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-inner">
        {profile.available && (
          <span className="badge">
            <span className="dot" /> Available for work
          </span>
        )}
        <h1>
          Hi, I'm <span className="gradient-text">{profile.name}</span>
        </h1>
        <p className="hero-role mono">
          &gt; {typed}
          <span className="caret">|</span>
        </p>
        <p className="hero-tagline">{profile.tagline}</p>
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">
            View my work
          </a>
          <a href="#contact" className="btn btn-ghost">
            Get in touch
          </a>
        </div>
        <ul className="hero-socials">
          {profile.socials.map((s) => (
            <li key={s.label}>
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <a href="#about" className="scroll-hint" aria-label="Scroll down">
        <span />
      </a>
    </section>
  );
}
