import { highlightedOthers, standardOthers } from "../data/projects";
import { ProjectCard } from "../components/ProjectCard";
import { Reveal } from "../components/Reveal";

export function OtherProjects() {
  const all = [...highlightedOthers, ...standardOthers];
  return (
    <section id="more-projects" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">More Work</span>
          <h2 className="section-title">Other Projects</h2>
        </div>
        <div className="cards">
          {all.map((p) => (
            <Reveal key={p.id}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}