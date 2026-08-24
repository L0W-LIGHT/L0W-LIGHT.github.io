import { site } from "../data/site";

export function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <div className="footer-name">{site.name}</div>
        <nav aria-label="Footer" className="footer-links">
          <a href={site.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href={site.resumePath} download>
            Resume
          </a>
        </nav>
        <div className="footer-copy">
          © 2026 {site.name} · Software Engineer · DevOps &amp; Backend
        </div>
      </div>
    </footer>
  );
}