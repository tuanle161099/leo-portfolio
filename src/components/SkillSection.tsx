function SkillSection() {
  return (
    <section
      id="skill"
      className="fade-up section-shell scroll-mt-28 px-2 py-8 sm:px-4"
    >
      <div className="section-grid">
        <div>
          <p className="section-label">Skill</p>
          <h2 className="section-title">
            A skill section that stays easy to scan.
          </h2>
        </div>
        <div className="glass-panel grid gap-3 p-5 sm:grid-cols-2">
          <div className="rounded-3xl border border-black/8 bg-white/70 p-4">
            <p className="text-sm font-semibold text-black">Frontend</p>
            <p className="mt-2 text-sm leading-6 text-black/60">
              React, TypeScript, Tailwind CSS, component architecture,
              accessibility, responsive design.
            </p>
          </div>
          <div className="rounded-3xl border border-black/8 bg-white/70 p-4">
            <p className="text-sm font-semibold text-black">Engineering</p>
            <p className="mt-2 text-sm leading-6 text-black/60">
              Performance, code quality, maintainability, DX, clean system
              thinking.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SkillSection
