import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'

const contactItems = [
  {
    label: 'Email',
    href: 'mailto:hello@leotuan.dev',
    icon: Mail,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/',
    icon: Github,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/',
    icon: Linkedin,
  },
]

function ContactSection() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-panel">
        <div className="section-heading section-heading--compact">
          <p className="section-label">Contact</p>
          <h2 className="section-title">Open to serious product, protocol, and engineering conversations.</h2>
          <p className="section-intro">
            If the work needs security awareness, implementation discipline, and a strong product
            instinct, this is the right place to start.
          </p>
        </div>

        <div className="contact-actions">
          {contactItems.map((item) => {
            const Icon = item.icon

            return (
              <a key={item.label} href={item.href} className="contact-link" target="_blank" rel="noreferrer">
                <span className="contact-link__icon">
                  <Icon size={16} />
                </span>
                <span>{item.label}</span>
                <ArrowUpRight size={16} />
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ContactSection
