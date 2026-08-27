import { site } from "../data/site";
import { Icon } from "../components/Icon";

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Contact</span>
        </div>
        <h2 className="contact-title">Let's build something useful.</h2>
        <p className="contact-sub">
          Open to opportunities in DevOps, Cloud, Backend and Platform
          Engineering.
        </p>
        <div className="contact-actions">
          <a
            className="btn btn-primary"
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
          <a className="btn btn-ghost" href={`mailto:${site.email}`}>
            Email <Icon name="mail" size={14} className="icon" />
          </a>
          <a className="btn btn-ghost" href={site.resumePath} download>
            Download Resume <Icon name="download" size={14} className="icon" />
          </a>
        </div>
      </div>
    </section>
  );
}