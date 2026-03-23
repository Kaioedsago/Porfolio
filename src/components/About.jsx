import { stats, education } from '../data/data'

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="section-label">// sobre mim</div>
        <div className="about-grid">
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
          </div>

          <div className="education-box">
              <h3 className="skills-group-title" style={{ marginTop: '2rem' }}>
                Formação
              </h3>
              {education.map((edu) => (
                <div className="edu-item" key={edu.course}>
                  <span className="edu-year">{edu.date}</span>
                  <p className="edu-course">{edu.course}</p>
                  <p className="edu-institution">{edu.institution}</p>
                </div>
              ))}
            </div>
        </div>
      </div>
    </section>
  )
}
