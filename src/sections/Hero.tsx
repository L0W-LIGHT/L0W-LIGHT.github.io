import { site } from "../data/site";
import { scrollToId } from "../lib/anchor";
import { Icon } from "../components/Icon";

export function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="container">
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="hero-eyebrow">
              <span className="dot" aria-hidden="true" />
              {site.headline}
            </div>
            <h1 className="hero-title">{site.name}</h1>
            <p className="hero-tagline">{site.tagline}</p>
            <p className="hero-note">{site.note}</p>

            <div className="hero-focus" aria-label="Focus areas">
              {site.focus.map((f) => (
                <span className="hero-focus-chip" key={f}>
                  {f}
                </span>
              ))}
            </div>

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
                <span className="mono">{site.email}</span>
              </span>
              <span>
                Location <span className="meta-val">{site.location}</span>
              </span>
            </div>
          </div>

          <figure className="hero-portrait">
            <span className="coord coord--tl mono" aria-hidden="true">
              +sys/me
            </span>
            <span className="coord coord--tr mono" aria-hidden="true">
              21.06N·72.88E
            </span>
            <div className="hero-frame">
              <img
                src="/assets/pfp1.jpeg"
                alt="Nikhil Singh"
                width={264}
                height={264}
                loading="eager"
              />
              <span className="frame-tick frame-tick--tl" aria-hidden="true" />
              <span className="frame-tick frame-tick--tr" aria-hidden="true" />
              <span className="frame-tick frame-tick--bl" aria-hidden="true" />
              <span className="frame-tick frame-tick--br" aria-hidden="true" />
            </div>
            <figcaption className="hero-portrait-meta mono">
              <span>github.com/L0W-LIGHT</span>
              <span aria-hidden="true">●</span>
              <span>mumbai, in</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}