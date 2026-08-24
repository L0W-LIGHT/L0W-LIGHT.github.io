import { featuredProjects } from "../data/projects";
import { ProjectCard } from "../components/ProjectCard";
import { Reveal } from "../components/Reveal";

export function FeaturedProjects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <span className="eyebrow">Featured Projects</span>
        <h2 className="section-title">Selected work</h2>
        <p className="section-note">
          Backend, distributed-systems and automation engineering.
        </p>
        <div className="cards">
          {featuredProjects.map((p, i) => (
            <Reveal key={p.id} delay={i * 90}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}