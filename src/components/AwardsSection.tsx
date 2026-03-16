const awards = [
  {
    title: 'Multiple hackathon wins in the Viction ecosystem',
    note: 'Recognition for strong execution on product and protocol challenges in competitive build environments.',
  },
  {
    title: 'Multiple hackathon wins in the Solana ecosystem',
    note: 'Validated technical depth across ecosystem-specific tooling, speed, and system design constraints.',
  },
  {
    title: 'Consistent delivery across advanced cryptography topics',
    note: 'A practical edge in ZKP, MPC, homomorphic encryption, and account abstraction-oriented work.',
  },
]

function AwardsSection() {
  return (
    <section id="awards" className="content-section">
      <div className="section-heading">
        <p className="section-label">Recognition</p>
        <h2 className="section-title">
          Competitive results that support the engineering narrative, not just decorate it.
        </h2>
      </div>

      <div className="awards-list">
        {awards.map((award, index) => (
          <article key={award.title} className="award-row">
            <span className="award-row__index">0{index + 1}</span>
            <div>
              <h3 className="award-row__title">{award.title}</h3>
              <p className="award-row__note">{award.note}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default AwardsSection
