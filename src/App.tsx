import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu } from 'lucide-react'
import AboutSection from './components/AboutSection'
import AwardsSection from './components/AwardsSection'
import ContactSection from './components/ContactSection'
import SkillSection from './components/SkillSection'
import WorkSection from './components/WorkSection'

const navigationItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skill' },
  { label: 'Selected Work', href: '#work' },
  { label: 'Recognition', href: '#awards' },
  { label: 'Contact', href: '#contact' },
]

function App() {
  const getActiveFromHash = () => window.location.hash.replace('#', '') || 'about'
  const [activeSection, setActiveSection] = useState(getActiveFromHash)

  useEffect(() => {
    const updateActiveSection = () => {
      setActiveSection(getActiveFromHash())
    }

    updateActiveSection()
    window.addEventListener('hashchange', updateActiveSection)

    return () => {
      window.removeEventListener('hashchange', updateActiveSection)
    }
  }, [])

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <div className="page-frame">
        <header className="site-header fade-up">
          <a href="#about" className="brand-mark">
            <span className="brand-mark__monogram">LT</span>
            <span>
              <strong>Le Thanh Tuan</strong>
              <small>Senior blockchain engineer</small>
            </span>
          </a>

          <nav className="site-nav">
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`site-nav__link ${activeSection === item.href.slice(1) ? 'is-active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-header__actions">
            <a href="#contact" className="primary-cta">
              Start a conversation
              <ArrowUpRight size={16} />
            </a>
            <button type="button" className="mobile-menu-button" aria-label="Navigation menu">
              <Menu size={18} />
            </button>
          </div>
        </header>

        <AboutSection />
        <SkillSection />
        <WorkSection />
        <AwardsSection />
        <ContactSection />

        <footer className="site-footer fade-up">
          <p>Built for protocol, product, and high-trust engineering work.</p>
          <a href="#about">Back to top</a>
        </footer>
      </div>
    </main>
  )
}

export default App
