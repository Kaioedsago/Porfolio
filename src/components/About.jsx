import { stats, education, courses } from '../data/data'

// Junta formação e cursos em uma timeline única ordenada
const timelineItems = [
  ...education.map((e) => ({ ...e, name: e.course, kind: 'graduation' })),
  ...courses.map((c) => ({ ...c, kind: 'course' })),
]

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="section-label">// sobre mim</div>

        <div className="about-grid">

          {/* Lado esquerdo: texto */}
          <div className="about-text">
            <h2 className="section-title">
              Um Caiçara apaixonado<br />
              <em>por tecnologia e games</em>
            </h2>
            <p>
              Sou apaixonado por tecnologias e tenho ampla experiência trabalhando
              com T.I. em diversos ambientes. Além disso, também atuei como professor
              de informática, compartilhando meu conhecimento e incentivando outros
              a explorar o mundo digital.
            </p>
            <p>
              Aprecio a criatividade que a tecnologia nos proporciona e estou
              constantemente buscando novas formas de aprimorar minha jornada nesse
              campo. Minha meta é desenvolver e concretizar ideias inovadoras,
              contribuindo para o avanço da tecnologia.
            </p>

            {/* Stats embaixo do texto 
            <div className="about-stats">
              {stats.map((s) => (
                <div className="stat-card" key={s.label}>
                  <span className="stat-num">{s.num}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              ))}
            </div>*/}
          </div>

          {/* Lado direito: timeline de formação + cursos */}
          <div className="about-timeline">
            <h3 className="about-timeline-title">Formações e Cursos</h3>

            <div className="about-tl">
              {timelineItems.map((item, i) => (
                <div className="about-tl-item" key={i}>
                  {/* Ponto e linha da timeline */}
                  <div className="about-tl-line">
                    <div className={`about-tl-dot ${item.kind === 'graduation' ? 'dot-grad' : 'dot-course'}`} />
                  </div>

                  {/* Conteúdo do item */}
                  <div className="about-tl-content">
                    <div className="about-tl-meta">
                      <span className="about-tl-date">{item.date}</span>
                      {item.hours && (
                        <span className="about-tl-hours">{item.hours}</span>
                      )}
                    </div>
                    <p className="about-tl-name">{item.name}</p>
                    <p className="about-tl-institution">{item.institution}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}