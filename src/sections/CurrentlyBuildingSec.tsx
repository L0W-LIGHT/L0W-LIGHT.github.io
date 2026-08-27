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
        <div className="section-head">
          <span className="eyebrow">In Progress</span>
          <h2 className="section-title">Currently building</h2>
        </div>

        <div className="build-panel">
          <div className="build-bar" role="status">
            <span className="build-bar-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="build-bar-title mono">{cb.title}</span>
            <span className="build-status">{cb.status}</span>
          </div>

          <div className="build-body">
            <div className="build-copy">
              <p className="build-kind mono">{cb.kind}</p>
              <h3 className="build-title">{cb.title}</h3>
              <p className="build-question">
                “Can network telemetry be used not just to observe a system, but
                to recommend how it should be configured?”
              </p>
              {cb.description.map((para) => (
                <p className="prose-text" key={para}>
                  {para}
                </p>
              ))}
            </div>

            <div className="build-flow">
              <span className="build-flow-title mono">{flow.label}</span>
              <ArchitectureDiagram flow={flow} />
            </div>
          </div>

          <div className="build-split">
            <div className="build-half">
              <div className="label-divider">Implemented</div>
              <ul className="check-list">
                {cb.implemented.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
            <div className="build-half build-half--plane">
              <div className="label-divider">Exploring / planned</div>
              <ul className="check-list check-list--plane">
                {cb.exploring.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="build-why">
            <div className="label-divider">Why I'm building it</div>
            <p className="prose-text">{cb.why}</p>
          </div>

          <div className="build-foot">
            <span className="label-divider">Technology</span>
            <div className="tag-row">
              {cb.technologies.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}