import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { site } from "../data/site";
import { scrollToId, setPendingScroll } from "../lib/anchor";
import { Icon } from "./Icon";

const SECTIONS = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "currently-building", label: "Currently Building" },
  { id: "hackathons", label: "Hackathons" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const go = (id: string) => {
    setOpen(false);
    if (pathname === "/") {
      scrollToId(id);
    } else {
      setPendingScroll(id);
      navigate("/");
    }
  };

  return (
    <header className="nav">
      <div className="container">
        <div className="nav-inner">
          <Link to="/" className="nav-brand">
            Nikhil Singh
          </Link>

          <nav aria-label="Primary" className="nav-links">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(s.id);
                }}
              >
                {s.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a
              className="icon-btn"
              aria-label="GitHub"
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="github" size={17} />
            </a>
            <a className="btn btn-ghost btn-sm" href={site.resumePath} download>
              Resume <Icon name="download" size={14} className="icon" />
              <span className="visually-hidden">(PDF)</span>
            </a>
          </div>

          <button
            className="nav-toggle"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-menu is-open">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={(e) => {
                e.preventDefault();
                go(s.id);
              }}
            >
              {s.label}
            </a>
          ))}
          <span className="mobile-sep" />
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a href={site.resumePath} download>
            Download Resume
          </a>
        </div>
      )}
    </header>
  );
}