const contactItems = ['Email', 'GitHub', 'LinkedIn']

function ContactSection() {
  return (
    <section
      id="contact"
      className="fade-up section-shell scroll-mt-28 px-2 pb-16 pt-8 sm:px-4"
    >
      <div className="section-grid">
        <div>
          <p className="section-label">Contact</p>
          <h2 className="section-title">
            A direct and low-friction contact area.
          </h2>
        </div>
        <div className="glass-panel p-6">
          <p className="max-w-xl text-base leading-8 text-black/68">
            Add your email, LinkedIn, GitHub, and a short availability note
            here. This area should make it obvious how to reach you.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {contactItems.map((item) => (
              <a
                key={item}
                href="#contact"
                className="rounded-full border border-black/10 bg-white/70 px-4 py-2 text-sm font-medium text-black transition hover:-translate-y-0.5 hover:bg-black hover:text-white"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
