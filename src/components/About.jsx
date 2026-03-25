import { stats, education, courses } from "../data/data";

// Junta formação e cursos em uma timeline única ordenada
const timelineItems = [
  ...education.map((e) => ({ ...e, name: e.course, kind: "graduation" })),
  ...courses.map((c) => ({ ...c, kind: "course" })),
];

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="section-label">// quem sou eu</div>

        <div className="about-grid">
          {/* Lado esquerdo: texto */}
          <div className="about-text">
            <h2 className="section-title">
              Explorando tecnlogia
              <br />
              <em>desde cedo.</em>
            </h2>
            <p>
              Apaixonado por tecnologia e games, nascido na Baixada Santista e
              sempre conectado com o mundo da computação. Isso me levou a
              trabalhar com T.I. em diferentes ambientes e também a compartilhar
              o que aprendi como professor de informática. Tenho grande
              interesse na área de desenvolvimento e também em dados, e estou
              sempre buscando evoluir e aprender coisas novas dentro da
              tecnologia.
            </p>
            <p>
              Fora do profissional, curto praia e gosto de ensinar e trocar
              conhecimento sempre que tenho oportunidade. Meu objetivo é
              continuar crescendo na área e transformar ideias em projetos
              reais.
            </p>

            {/* Stats embaixo do texto, mas acho que vou remover futuramente 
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
                    <div
                      className={`about-tl-dot ${item.kind === "graduation" ? "dot-grad" : "dot-course"}`}
                    />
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
  );
}
