import { Code2, Cpu, Layers3, ShieldCheck } from 'lucide-react'

const skillGroups = [
  {
    title: 'Protocol Engineering',
    icon: ShieldCheck,
    items: ['Solidity', 'Rust', 'Smart contract architecture', 'Security-minded delivery'],
    tone: 'warm',
  },
  {
    title: 'Product Frontend',
    icon: Layers3,
    items: ['React', 'TypeScript', 'Design systems', 'Responsive interaction design'],
    tone: 'cool',
  },
  {
    title: 'Backend Systems',
    icon: Cpu,
    items: ['Node.js', 'Golang', 'API orchestration', 'Scalable service design'],
    tone: 'fresh',
  },
  {
    title: 'Applied Research',
    icon: Code2,
    items: ['ZKP', 'MPC', 'Homomorphic encryption', 'Account abstraction'],
    tone: 'neutral',
  },
]

function SkillSection() {
  return (
    <section id="skill" className="content-section">
      <div className="section-heading">
        <p className="section-label">Skills</p>
        <h2 className="section-title">
          Built across protocol depth, product craft, and engineering discipline.
        </h2>
        <p className="section-intro">
          The stack is broad, but the through-line is disciplined execution: choose the right
          abstraction, keep systems understandable, and ship interfaces people can trust.
        </p>
      </div>

      <div className="skill-grid">
        {skillGroups.map((group) => {
          const Icon = group.icon

          return (
            <article key={group.title} className={`skill-card skill-card--${group.tone}`}>
              <div className="skill-card__icon">
                <Icon size={18} />
              </div>
              <p className="skill-card__title">{group.title}</p>
              <ul className="skill-card__list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default SkillSection
