import { certifications, education } from "../data/education";

export function EducationSec() {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Education</span>
          <h2 className="section-title">Background</h2>
        </div>
        {education.map((e) => (
          <div className="edu-item" key={e.degree}>
            <div>
              <div className="edu-degree">{e.degree}</div>
              <div className="edu-school">{e.school}</div>
            </div>
            <div>
              <span className="edu-period">{e.period}</span>
              <span className="edu-cgpa"> · {e.cgpa}</span>
            </div>
          </div>
        ))}

        <div className="cert-block">
          <span className="eyebrow">Certifications</span>
          <div className="cert-row">
            {certifications.map((c) => (
              <span key={c.name}>{c.name}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}