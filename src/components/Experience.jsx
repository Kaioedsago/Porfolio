import { useState, useEffect, useRef } from 'react'
import { experiences } from '../data/data'

const ITEMS_PER_PAGE = 3

export default function Experience() {
  const [visible, setVisible] = useState(ITEMS_PER_PAGE)
  const itemsRef = useRef([])

  function handleVerMais() {
    setVisible((prev) => prev + ITEMS_PER_PAGE)
  }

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
  }, [visible]) //

  // Fatia os arrays pra ver só os visisveis 
  const visibleExperiences = experiences.slice(0, visible)
  const hasMore = visible < experiences.length

  return (
    <section className="experience" id="experience">
      <div className="container">
        <div className="section-label">// experiências</div>
        <h2 className="section-title">Onde já <em>trabalhei</em></h2>

        <div className="timeline">
          {visibleExperiences.map((exp, i) => (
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

        {/* Botão de ver mais só se tiver mais experiencias, se tiver lendo me ajuda ai kkkkk */}
        {hasMore && (
          <div className="timeline-more">
            <button className="timeline-more-btn" onClick={handleVerMais}>
              Ver mais experiências
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  )
}