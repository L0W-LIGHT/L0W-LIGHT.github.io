import { Link } from "react-router-dom";
import type { Project } from "../data/types";
import { Icon } from "./Icon";

export function ProjectCard({ project }: { project: Project }) {
  const href = `/projects/${project.id}`;
  return (
    <article className="card">
      <div className="card-top">
        {project.status && <span className="card-status">{project.status}</span>}
        {project.achievement && (
          <span className="card-achievement">{project.achievement}</span>
        )}
      </div>
      <h3 className="card-title">
        <Link to={href}>{project.title}</Link>
      </h3>
      <span className="card-sub">{project.subtitle}</span>
      <p className="card-desc">{project.shortDescription}</p>
      <div className="card-tags">
        {project.technologies.slice(0, 7).map((t) => (
          <span className="tag" key={t}>
            {t}
          </span>
        ))}
      </div>
      <div className="card-foot">
        <Link to={href} className="btn btn-primary btn-sm">
          View Project
        </Link>
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost btn-sm"
          >
            <Icon name="external" size={14} className="icon" />
            GitHub
          </a>
        ) : project.sourceNote ? (
          <span className="mono" style={{ color: "var(--text-faint)" }}>
            {project.sourceNote}
          </span>
        ) : null}
      </div>
    </article>
  );
}