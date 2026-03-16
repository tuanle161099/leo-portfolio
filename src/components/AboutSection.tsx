import { useEffect, useState } from 'react'
import { ArrowRight, MapPin, Sparkles } from 'lucide-react'
import avatarImage from '../assets/about/avatar.jpg'

const roles = ['Blockchain', 'Frontend', 'Backend']

const metrics = [
  {
    label: 'Smart contract delivery',
    value: '3+ years',
    detail: 'Production Solidity and Rust systems for DeFi, wallets, and GamingFi.',
  },
  {
    label: 'Fullstack execution',
    value: '4 years',
    detail: 'React, Next.js, Node.js, Golang, and end-to-end product architecture.',
  },
  {
    label: 'Advanced cryptography',
    value: 'ZKP / MPC',
    detail: 'Applied modern privacy and account abstraction patterns under real constraints.',
  },
]

function AboutSection() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setRoleIndex((currentIndex) => (currentIndex + 1) % roles.length)
    }, 4000)

    return () => window.clearInterval(intervalId)
  }, [])

  return (
    <section id="about" className="hero-section">
      <div className="hero-copy">
        <div className="eyebrow fade-up">
          <Sparkles size={14} />
          <span>Editorial technical portfolio</span>
        </div>

        <p className="kicker fade-up fade-up-delay-1">Based in Ho Chi Minh City, Vietnam</p>

        <h1 className="hero-title fade-up fade-up-delay-2">
          Senior{' '}
          <span key={roles[roleIndex]} className="hero-title__accent animate-role-swap">
            {roles[roleIndex]}
          </span>{' '}
          developer building secure systems with product-level polish.
        </h1>

        <div className="hero-body fade-up fade-up-delay-3">
          <p>
            Le Thanh Tuan delivers high-trust applications across smart contracts, wallets, DeFi,
            and fullstack platforms. The focus is consistent: strong protocol thinking, clean
            implementation, and interfaces that feel reliable in production.
          </p>
          <p>
            Recent work spans secure contract architecture, advanced cryptography, account
            abstraction, and user-facing product systems that need to be fast, clear, and stable.
          </p>
        </div>

        <div className="hero-actions fade-up fade-up-delay-4">
          <a href="#work" className="primary-cta">
            View selected work
            <ArrowRight size={16} />
          </a>
          <a href="#contact" className="secondary-cta">
            Contact details
          </a>
        </div>
      </div>

      <div className="hero-aside fade-up fade-up-delay-2">
        <article className="portrait-card">
          <div className="portrait-card__frame">
            <img src={avatarImage} alt="Le Thanh Tuan" className="portrait-card__image" />
          </div>
          <div className="portrait-card__meta">
            <div>
              <p>Le Thanh Tuan</p>
              <span>Senior engineer</span>
            </div>
            <div className="location-chip">
              <MapPin size={14} />
              <span>Ho Chi Minh City</span>
            </div>
          </div>
        </article>

        <div className="hero-note">
          <p className="hero-note__label">Core focus</p>
          <p className="hero-note__text">
            Secure protocol design, frontend clarity, and engineering systems that can scale under
            pressure.
          </p>
        </div>
      </div>

      <div className="metrics-grid fade-up fade-up-delay-4">
        {metrics.map((metric) => (
          <article key={metric.label} className="metric-card">
            <p className="metric-card__label">{metric.label}</p>
            <h2 className="metric-card__value">{metric.value}</h2>
            <p className="metric-card__detail">{metric.detail}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default AboutSection
