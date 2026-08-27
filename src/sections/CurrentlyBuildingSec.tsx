import { currentlyBuilding as cb } from "../data/currentlyBuilding";
import { ArchitectureDiagram } from "../components/ArchitectureDiagram";

export function CurrentlyBuildingSec() {
  const flow = {
    label: cb.architecture.label,
    steps: cb.architecture.steps.map((s) => ({ label: s })),
  };
  return (
    <section id="currently-building" className="section">
      <div className="container">
        <span className="eyebrow">In Progress</span>
        <h2 className="section-title">Currently Building</h2>
        <div className="panel build-panel">
          <div className="build-head">
            <h3 className="build-title">{cb.title}</h3>
            <span className="build-status">{cb.status}</span>
          </div>
          <span className="build-kind mono">{cb.kind}</span>
          <p className="prose-text">{cb.shortDescription}</p>
          <p className="build-question">
            “Can network telemetry be used not just to observe a system, but to
            recommend how it should be configured?”
          </p>
          {cb.description.map((para) => (
            <p className="prose-text" key={para}>
              {para}
            </p>
          ))}

          <div className="why">
            <span className="label-divider">Why I'm building it</span>
            <p className="prose-text">{cb.why}</p>
          </div>

          <div className="label-divider">Implemented so far</div>
          <ul className="check-list">
            {cb.implemented.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>

          <div className="label-divider">Planned / exploring</div>
          <ul className="check-list check-list--plane">
            {cb.exploring.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>

          <div className="label-divider">Technology</div>
          <div className="tag-row">
            {cb.technologies.map((t) => (
              <span className="tag" key={t}>
                {t}
              </span>
            ))}
          </div>

          <ArchitectureDiagram flow={flow} />
        </div>
      </div>
    </section>
  );
}