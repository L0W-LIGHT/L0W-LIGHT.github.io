import { site } from "../data/site";
import { scrollToId } from "../lib/anchor";
import { Icon } from "../components/Icon";

export function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="container">
        <div className="hero-eyebrow">
          <span className="dot" aria-hidden="true" />
          {site.headline}
        </div>
        <h1 className="hero-title">{site.name}</h1>
        <p className="hero-tagline">{site.tagline}</p>
        <div className="hero-tech">{site.techLine}</div>
        <div className="hero-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => scrollToId("projects")}
          >
            View Projects <Icon name="arrow" size={14} className="icon" />
          </button>
          <a
            className="btn btn-ghost"
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub <Icon name="external" size={14} className="icon" />
          </a>
          <a
            className="btn btn-ghost"
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn <Icon name="external" size={14} className="icon" />
          </a>
          <a className="btn btn-ghost" href={site.resumePath} download>
            Download Resume <Icon name="download" size={14} className="icon" />
          </a>
        </div>
        <div className="hero-meta">
          <span>
            Location <span className="meta-val">{site.location}</span>
          </span>
          <span>
            <span className="mono">{site.email}</span>
          </span>
        </div>
      </div>
    </section>
  );
}