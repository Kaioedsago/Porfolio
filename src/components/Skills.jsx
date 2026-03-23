import { useEffect, useRef } from 'react'

const hardSkills = [
  { icon: 'JS', label: 'JavaScript', color: '#F7DF1E' },
  { icon: 'H5', label: 'HTML5', color: '#E34F26' },
  { icon: '⚛', label: 'React', color: '#61DAFB' },
  { icon: '⬢', label: 'Node.js', color: '#339933' },
  { icon: 'TS', label: 'TypeScript', color: '#3178C6' },
  { icon: '☕', label: 'Java', color: '#F89820' },
  { icon: 'C3', label: 'CSS3', color: '#264DE4' },
  { icon: '~', label: 'Tailwind', color: '#38BDF8' },
  { icon: '⌥', label: 'GitHub', color: '#ffffff' },
  { icon: 'Φ', label: 'PHP', color: '#777BB4' },
]

const softSkills = [
  'Comunicação assertiva',
  'Adaptabilidade',
  'Trabalho em Equipe',
  'Liderança',
  'Gestão de Tempo',
]

export default function Skills() {
  const sectionRef = useRef(null)
  const itemsRef = useRef([])

  useEffect(() => {
    itemsRef.current.forEach((el) => {
      if (el) {
        el.style.opacity = '0'
        el.style.transform = 'translateY(20px)'
        el.style.transition = 'opacity 0.4s ease, transform 0.4s ease'
      }
    })

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          itemsRef.current.forEach((el, i) => {
            if (el) {
              setTimeout(() => {
                el.style.opacity = '1'
                el.style.transform = 'translateY(0)'
              }, i * 60)
            }
          })
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="skills" id="skills" ref={sectionRef}>
      <div className="container">
        <div className="section-label">// skills</div>
        <h2 className="section-title">Minhas <em>ferramentas</em></h2>

        <div className="skills-wrapper">
          <div className="skills-col">
            <h3 className="skills-group-title">Hard Skills</h3>
            <div className="skills-grid">
              {hardSkills.map((skill, i) => (
                <div
                  className="skill-item"
                  key={skill.label}
                  style={{ '--clr': skill.color }}
                  ref={(el) => (itemsRef.current[i] = el)}
                >
                  <span className="skill-icon">{skill.icon}</span>
                  <span>{skill.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="skills-divider" />

          <div className="skills-col">
            <h3 className="skills-group-title">Soft Skills</h3>
            <ul className="soft-skills">
              {softSkills.map((s) => (
                <li key={s}>
                  <span className="soft-dot" />
                  {s}
                </li>
              ))}
            </ul>

            <div className="education-box">
              <h3 className="skills-group-title" style={{ marginTop: '2rem' }}>
                Formação
              </h3>
              <div className="edu-item">
                <span className="edu-year">2023 — 2025</span>
                <p className="edu-course">Análise e Desenvolvimento de Sistemas</p>
                <p className="edu-institution">Universidade São Judas Tadeu</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}