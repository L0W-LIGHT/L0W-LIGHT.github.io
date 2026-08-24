import { Link, useLocation, useParams } from "react-router-dom";
import { useEffect } from "react";
import { featuredProjects, projectBySlug } from "../data/projects";
import { ArchitectureDiagram } from "../components/ArchitectureDiagram";
import { ProjectCard } from "../components/ProjectCard";
import { Icon } from "../components/Icon";
import { site } from "../data/site";
import { NotFound } from "./NotFound";

export function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? projectBySlug(slug) : undefined;

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — ${site.name}`;
    }
    return () => {
      document.title = `${site.name} — Software Engineer | DevOps & Backend`;
    };
  }, [project]);

  if (!project) {
    return <NotFound />;
  }

  const related = featuredProjects.filter((p) => p.id !== project.id).slice(0, 3);

  return (
    <main className="project-page">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">
            <Link to="/" className="back-link">
              ← Back to projects
            </Link>
            <span className="eyebrow-dot">·</span>
            <span>{project.category}</span>
          </span>
          <h1 className="page-title">{project.title}</h1>
          <p className="page-sub">{project.subtitle}</p>
          <div className="page-meta">
            {project.status && <span className="tag tag--accent">{project.status}</span>}
            {project.achievement && <span className="tag tag--accent">{project.achievement}</span>}
            {project.githubUrl && (
              <a
                className="btn btn-ghost btn-sm"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="external" size={14} className="icon" /> GitHub
              </a>
            )}
            {!project.githubUrl && project.sourceNote && (
              <span className="tag">{project.sourceNote}</span>
            )}
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="project-section">
          <div>
            <h2 className="section-heading">Overview</h2>
            {project.description.map((para) => (
              <p className="prose-text" key={para}>
                {para}
              </p>
            ))}
          </div>

          <div className="why-block">
            <div className="callout">
              <div className="callout-title">Why I built it</div>
              <p>{project.whyIBuiltIt}</p>
            </div>
          </div>
        </div>
      </section>

      {project.howItWorks && (
        <section className="section container">
          <h2 className="section-heading">How it works</h2>
          <div className="how-list">
            {project.howItWorks.map((step, i) => (
              <div className="how-step" key={step}>
                <span className="how-step-index">{i + 1}</span>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="section container">
        <div className="pp-grid">
          <div>
            <h2 className="section-heading">Architecture</h2>
            {project.architecture ? (
              <ArchitectureDiagram flow={project.architecture} />
            ) : (
              <p className="prose-text">See the project repository for details.</p>
            )}
          </div>
          <div>
            <h2 className="section-heading">Technical highlights</h2>
            <div className="highlight-list">
              {project.highlights.map((h) => (
                <div className="highlight-item" key={h}>
                  {h}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section container">
        <h2 className="section-heading">Technology stack</h2>
        <div className="panel stack-panel">
          <div className="meta-line mono">stack</div>
          <div className="tag-row">
            {project.technologies.map((t) => (
              <span className="tag tag--accent" key={t}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {project.benchmark && (
        <section className="section container">
          <div className="benchmark">
            <div className="benchmark-title">Measured / verified</div>
            <ul>
              {project.benchmark.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section container">
        <h2 className="section-heading">Related work</h2>
        <div className="cards">
          {related.map((p) => (
            <ProjectCard project={p} key={p.id} />
          ))}
        </div>
        <p className="back-row">
          <Link to="/">← Back to home</Link>
        </p>
      </section>
    </main>
  );
}