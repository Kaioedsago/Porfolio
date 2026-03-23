import { useState } from 'react'

const projects = [
  {
    icon: '🌐',
    tag: 'Web',
    category: 'web',
    title: 'Landing Page',
    description: 'Site institucional responsivo com design moderno e animações CSS.',
    techs: ['HTML', 'CSS', 'JS'],
  },
  {
    icon: '📱',
    tag: 'Mobile',
    category: 'mobile',
    title: 'App Mobile',
    description: 'Aplicativo desenvolvido com foco em usabilidade e experiência do usuário.',
    techs: ['React Native', 'Node'],
  },
  {
    icon: '⚡',
    tag: 'Web',
    category: 'web',
    title: 'Sistema Web',
    description: 'Plataforma fullstack com autenticação, dashboard e integração com APIs.',
    techs: ['React', 'PHP', 'MySQL'],
  },
]

const filters = ['all', 'web', 'mobile', 'desktop']

export default function Projects() {
  const [active, setActive] = useState('all')

  const filtered = projects.filter(
    (p) => active === 'all' || p.category === active
  )

  return (
    <section className="projects" id="projects">
      <div className="container">
        <div className="section-label">// projetos</div>
        <h2 className="section-title">O que já <em>construí</em></h2>

        <div className="project-filters">
          {filters.map((f) => (
            <button
              key={f}
              className={`filter-btn ${active === f ? 'active' : ''}`}
              onClick={() => setActive(f)}
            >
              {f === 'all' ? 'Tudo' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filtered.map((p, i) => (
            <div className="project-card" key={i}>
              <div className="project-img">
                <span className="project-icon">{p.icon}</span>
              </div>
              <div className="project-info">
                <span className="project-tag">{p.tag}</span>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="project-techs">
                  {p.techs.map((t) => <span key={t}>{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}