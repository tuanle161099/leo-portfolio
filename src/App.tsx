import { useEffect, useState } from 'react'
import AboutSection from './components/AboutSection'
import AwardsSection from './components/AwardsSection'
import ContactSection from './components/ContactSection'
import SkillSection from './components/SkillSection'
import WorkSection from './components/WorkSection'

const navigationItems = [
  { label: 'About', href: '#about' },
  { label: 'Skill', href: '#skill' },
  { label: 'Work', href: '#work' },
  { label: 'Awards', href: '#awards' },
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
    <main className="min-h-screen bg-white font-sans text-black">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <header className="sticky top-4 z-50 fade-up">
          <div className="glass-nav mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-[1.75rem] px-4 py-3 font-mono sm:px-5">
            <a
              href="#about"
              className="shrink-0 text-sm font-semibold tracking-[0.24em] text-black/80 uppercase"
            >
              Leo
            </a>
            <nav className="hidden items-center gap-2 md:flex">
              {navigationItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`liquid-link ${activeSection === item.href.slice(1) ? 'is-active' : ''}`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <a
              href="#contact"
              className="rounded-full bg-black px-4 py-2 text-sm font-medium text-white transition hover:scale-[1.02] hover:bg-black/90"
            >
              Let&apos;s talk
            </a>
          </div>
        </header>

        <AboutSection />
        <SkillSection />
        <WorkSection />
        <AwardsSection />
        <ContactSection />
      </div>
    </main>
  )
}

export default App
