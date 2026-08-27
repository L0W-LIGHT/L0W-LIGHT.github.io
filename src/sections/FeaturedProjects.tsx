import { featuredProjects } from "../data/projects";
import { FeaturedCard } from "../components/FeaturedCard";
import { Reveal } from "../components/Reveal";

export function FeaturedProjects() {
  const [lead, ...rest] = featuredProjects;
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Featured Projects</span>
          <h2 className="section-title">Selected work</h2>
          <p className="section-note">
            Backend, distributed systems and automation — the projects that
            show how I think about systems.
          </p>
        </div>

        {lead && (
          <Reveal>
            <FeaturedCard project={lead} index={0} lead />
          </Reveal>
        )}

        {rest.length > 0 && (
          <div className="featured-grid">
            {rest.map((p, i) => (
              <Reveal key={p.id} delay={80}>
                <FeaturedCard project={p} index={i + 1} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}