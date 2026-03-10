const projects = ['Project One', 'Project Two', 'Project Three']

function WorkSection() {
  return (
    <section
      id="work"
      className="fade-up section-shell scroll-mt-28 px-2 py-8 sm:px-4"
    >
      <div className="section-grid">
        <div>
          <p className="section-label">Work</p>
          <h2 className="section-title">
            Project highlights with room for impact and results.
          </h2>
        </div>
        <div className="grid gap-4">
          {projects.map((project) => (
            <article
              key={project}
              className="glass-panel group p-5 transition hover:-translate-y-1"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold tracking-[-0.03em] text-black">
                    {project}
                  </h3>
                  <p className="max-w-2xl text-sm leading-7 text-black/65">
                    Use this card to describe the product, your role, the stack
                    you used, and the outcome you delivered.
                  </p>
                </div>
                <span className="rounded-full border border-black/10 bg-white/65 px-3 py-1 text-xs font-medium text-black/55">
                  Case study
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WorkSection
