const projects = [
  {
    title: 'DeFi protocol architecture',
    summary:
      'Designed and delivered secure contract flows for capital movement, user incentives, and operational safety.',
    stack: 'Solidity, Rust, protocol design',
    outcome: 'Focused on trust minimization, predictable execution paths, and maintainable contracts.',
  },
  {
    title: 'Web3 wallet experiences',
    summary:
      'Built product surfaces that translate complex blockchain operations into interfaces users can actually navigate.',
    stack: 'React, TypeScript, account abstraction',
    outcome: 'Improved usability around signing flows, state handling, and wallet interactions.',
  },
  {
    title: 'GamingFi product systems',
    summary:
      'Connected on-chain mechanics with frontend and backend systems for fast iteration without compromising architecture.',
    stack: 'Next.js, Node.js, Golang',
    outcome: 'Balanced product velocity with scalable app structure and clear ownership boundaries.',
  },
]

function WorkSection() {
  return (
    <section id="work" className="content-section">
      <div className="section-heading">
        <p className="section-label">Selected Work</p>
        <h2 className="section-title">Three work modes: protocol, product, and execution under load.</h2>
      </div>

      <div className="work-grid">
        {projects.map((project, index) => (
          <article key={project.title} className="work-card">
            <div className="work-card__header">
              <span className="work-card__index">0{index + 1}</span>
              <span className="work-card__stack">{project.stack}</span>
            </div>
            <h3 className="work-card__title">{project.title}</h3>
            <p className="work-card__summary">{project.summary}</p>
            <p className="work-card__outcome">{project.outcome}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default WorkSection
