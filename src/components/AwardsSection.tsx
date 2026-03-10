const awards = [
  'Award or recognition title',
  'Competition result or scholarship',
  'Certification or notable milestone',
]

function AwardsSection() {
  return (
    <section
      id="awards"
      className="fade-up section-shell scroll-mt-28 px-2 py-8 sm:px-4"
    >
      <div className="section-grid">
        <div>
          <p className="section-label">Awards</p>
          <h2 className="section-title">
            Personal achievements in a clear, lightweight format.
          </h2>
        </div>
        <div className="glass-panel divide-y divide-black/8 p-2">
          {awards.map((item) => (
            <div key={item} className="px-4 py-5">
              <p className="text-base font-medium text-black">{item}</p>
              <p className="mt-1 text-sm leading-6 text-black/60">
                Add the year, organizer, and why it matters.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AwardsSection
