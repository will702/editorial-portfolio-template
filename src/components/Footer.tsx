import { contact, site } from '../data/site';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div>
          <div className="footer-name">{site.name}</div>
          <div className="footnote">
            {site.location} · {site.timezone} · Built in {CURRENT_YEAR}
          </div>
        </div>
        <nav aria-label="Social" className="footer-links">
          <a href={`mailto:${contact.email}`}>Email</a>
          <a href={contact.github} target="_blank" rel="noreferrer noopener">
            GitHub
          </a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer noopener">
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}
