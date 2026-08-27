export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">About</span>
          <h2 className="section-title">The layer between apps and their infrastructure</h2>
        </div>
        <p className="about-copy">
          I'm a software engineer interested in the layer where applications
          meet infrastructure — backend systems, cloud platforms, automation,
          networking and reliability.
        </p>
        <p className="about-copy">
          Most of my projects start with a question or a problem I want to
          understand rather than a technology I want to showcase. I enjoy
          building things, figuring out why they break, and understanding what
          happens underneath.
        </p>

        <div className="likes">
          <div className="likes-title">What I like building</div>
          <ul className="likes-list">
            <li>Backend systems that handle work asynchronously</li>
            <li>Infrastructure that can be reproduced instead of manually configured</li>
            <li>Automation that removes repetitive operational work</li>
            <li>Networking and distributed-system experiments</li>
          </ul>
        </div>
      </div>
    </section>
  );
}