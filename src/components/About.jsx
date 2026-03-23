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

          <div className="about-stats">
            {[
              { num: '3+', label: 'Anos de Experiência' },
              { num: '10+', label: 'Projetos Entregues' },
              { num: '3', label: 'Empresas' },
              { num: '∞', label: 'Curiosidade' },
            ].map((s) => (
              <div className="stat-card" key={s.label}>
                <span className="stat-num">{s.num}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}