import { skills } from "../data/skills";

export function TechStack() {
  return (
    <section id="tech-stack" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Technical Stack</span>
          <h2 className="section-title">Tooling I work with</h2>
        </div>
        <div className="skill-grid">
          {skills.map((group) => (
            <div className="skill-cell" key={group.label}>
              <div className="skill-label">{group.label}</div>
              <ul>
                {group.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}