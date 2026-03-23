import { useEffect, useRef } from 'react'

const experiences = [
  {
    date: '2023 — Atualmente',
    title: 'Assistente de Gestão / T.I',
    company: 'Leroy Merlin Santos',
    description:
      'Cuidando de toda parte tecnologia da loja de Santos, desde celulares e notebooks até caixas e impressoras. Atuando também na comunicação visual da loja.',
    current: true,
  },
  {
    date: '2023 — 2023',
    title: 'Desenvolvedor Fullstack',
    company: 'Summer Comunicação',
    description:
      'No pouco tempo que passei por lá tive o prazer de ampliar meus conhecimentos, tendo desenvolvido um aplicativo e diversos sites e landing pages.',
    current: false,
  },
  {
    date: '2022 — 2023',
    title: 'Instrutor de Informática',
    company: 'CED Centro de Ensino Digital',
    description:
      'Compartilhando conhecimento e incentivando alunos a explorar o mundo digital, desenvolvendo habilidades práticas em tecnologia.',
    current: false,
  },
]

export default function Experience() {
  const itemsRef = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.2 }
    )
    itemsRef.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="experience" id="experience">
      <div className="container">
        <div className="section-label">// experiências</div>
        <h2 className="section-title">Onde já <em>trabalhei</em></h2>
        <div className="timeline">
          {experiences.map((exp, i) => (
            <div
              className="timeline-item"
              key={i}
              ref={(el) => (itemsRef.current[i] = el)}
            >
              <div className="timeline-dot" />
              <div className="timeline-content">
                <span className="timeline-date">{exp.date}</span>
                <h3>{exp.title}</h3>
                <span className="timeline-company">{exp.company}</span>
                <p>{exp.description}</p>
                {exp.current && (
                  <span className="timeline-badge current">Em andamento</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}