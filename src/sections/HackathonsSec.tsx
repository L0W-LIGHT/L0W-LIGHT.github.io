import { achievements, hackathons } from "../data/hackathons";

const EVISION_FLOW = [
  "Sparse Data",
  "GAN Synthetic Data",
  "Feature Engineering",
  "LSTM",
  "Forecast",
  "Infrastructure Planning",
];

export function HackathonsSec() {
  return (
    <section id="hackathons" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Hackathons</span>
          <h2 className="section-title">Experiments built under constraints</h2>
          <p className="section-note">
            Fast, time-boxed builds — often leaning on a technique I had to
            learn quickly.
          </p>
        </div>

        <div className="hack-list">
          {hackathons.map((h, i) => (
            <div className="hack-item" key={h.name}>
              <div className="hack-index mono" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="hack-main">
                <div className="hack-name">{h.name}</div>
                <div className="hack-project mono">{h.project}</div>
                <p className="hack-desc">{h.description}</p>
              </div>
              <div className="hack-meta">
                <span className="hack-placement">{h.placement}</span>
                <small>
                  {h.org} · {h.year}
                </small>
              </div>
            </div>
          ))}
        </div>

        <div className="evision-callout">
          <div className="evision-head">
            <span className="evision-label mono">EVision pipeline</span>
            <span className="evision-tags mono">GAN + LSTM</span>
          </div>
          <div className="evision-flow" aria-label="EVision data pipeline">
            {EVISION_FLOW.map((step, i) => (
              <span className="evision-step" key={step}>
                {step}
                {i < EVISION_FLOW.length - 1 && <em aria-hidden="true">↓</em>}
              </span>
            ))}
          </div>
        </div>

        <div className="achievements">
          <span className="eyebrow">Achievements</span>
          <ul>
            {achievements.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}