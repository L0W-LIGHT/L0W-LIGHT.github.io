import { experience } from "../data/experience";

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Experience</span>
          <h2 className="section-title">Where I've worked</h2>
        </div>
        <div className="timeline">
          {experience.map((e) => (
            <div className="exp-item" key={e.company}>
              <div className="exp-head">
                <span className="exp-role">{e.role}</span>
                <span className="exp-company">· {e.company}</span>
                <span className="exp-period">{e.period}</span>
              </div>
              <p className="exp-summary">{e.summary}</p>
              <ul className="exp-detail-list">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}