import { profile } from '../data/portfolio.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="muted small">
          © {new Date().getFullYear()} {profile.name}.
        </p>
        <ul className="hero-socials">
          {profile.socials.map((s) => (
            <li key={s.label}>
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#top" className="small">Back to top ↑</a>
      </div>
    </footer>
  );
}
