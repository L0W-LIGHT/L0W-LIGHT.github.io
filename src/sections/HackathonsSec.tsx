import { achievements, hackathons } from "../data/hackathons";

export function HackathonsSec() {
  return (
    <section id="hackathons" className="section">
      <div className="container">
        <span className="eyebrow">Hackathons</span>
        <h2 className="section-title">Experiments built under constraints</h2>
        <div className="hack-list">
          {hackathons.map((h) => (
            <div className="hack-item" key={h.name}>
              <div className="hack-main">
                <div className="hack-name">{h.name}</div>
                <div className="hack-project">{h.project}</div>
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