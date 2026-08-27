import { Fragment } from "react";
import { Link } from "react-router-dom";
import type { Project } from "../data/types";
import { Icon } from "./Icon";

interface FeaturedCardProps {
  project: Project;
  index: number;
  lead?: boolean;
}

/**
 * Editorial case-study card for the Featured Projects section.
 * - `lead` (first project) renders as a large horizontal case study.
 * - non-lead projects render as paired case-study cards.
 * Uses the project's own architecture steps as a small technical motif,
 * never stock imagery.
 */
export function FeaturedCard({ project, index = 0, lead = false }: FeaturedCardProps) {
  const href = `/projects/${project.id}`;
  const steps = (project.architecture?.steps ?? []).slice(0, 5);

  return (
    <article
      className={`featured-card ${lead ? "featured-card--lead" : "featured-card--pair"}`}
    >
      <div className="featured-top">
        <span className="featured-index mono" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="featured-cat mono">{project.category}</span>
      </div>

      <div className="featured-main">
        <div className="featured-text">
          <h3 className="featured-title">
            <Link to={href}>{project.title}</Link>
          </h3>
          <p className="featured-sub">{project.subtitle}</p>
          <p className="featured-desc">{project.shortDescription}</p>
          <div className="featured-links">
            <Link to={href} className="btn btn-primary btn-sm">
              View case study <Icon name="arrow" size={14} className="icon" />
            </Link>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm"
              >
                <Icon name="external" size={14} className="icon" /> GitHub
              </a>
            )}
          </div>
        </div>

        {steps.length > 0 && (
          <div className="featured-visual" aria-hidden="true">
            <div className="featured-flow">
              {steps.map((s, i) => (
                <Fragment key={`${s.label}-${i}`}>
                  <span className="featured-node">{s.label}</span>
                  {i < steps.length - 1 && <span className="featured-arrow" />}
                </Fragment>
              ))}
            </div>
          </div>
        )}
      </div>

      {project.technologies.length > 0 && (
        <div className="featured-tags">
          {project.technologies.slice(0, 8).map((t) => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}