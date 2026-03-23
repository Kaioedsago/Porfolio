import { useState } from 'react'
import { personal } from '../data/data'

export default function Contact() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  })
  const [sent, setSent] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    const message = `Olá Kaio! Me chamo ${form.firstName} ${form.lastName}.%0A%0A${form.message}%0A%0AEmail: ${form.email}${form.phone ? `%0ATelefone: ${form.phone}` : ''}`
    window.open(`${personal.whatsapp}?text=${message}`, '_blank')
    setSent(true)
    setTimeout(() => {
      setForm({ firstName: '', lastName: '', email: '', phone: '', message: '' })
      setSent(false)
    }, 3000)
  }

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="section-label">// contato</div>
        <h2 className="contact-title">Vamos construir<br /><em>algo juntos</em></h2>

        <div className="contact-grid">
          {/* Lado esquerdo: informações de contato */}
          <div className="contact-info">
            <p className="contact-intro">
              Estou aberto a novas oportunidades, freelas e colaborações.
              Se tiver um projeto em mente, vamos conversar.
            </p>

            <div className="contact-links">
              <a href={`mailto:${personal.email}`} className="contact-link">
                <span className="contact-link-label">E-mail</span>
                <span className="contact-link-value">{personal.email}</span>
              </a>
              <a href={personal.whatsapp} target="_blank" rel="noreferrer" className="contact-link">
                <span className="contact-link-label">WhatsApp</span>
                <span className="contact-link-value">Clique para conversar</span>
              </a>
              <a href={personal.linkedin} target="_blank" rel="noreferrer" className="contact-link">
                <span className="contact-link-label">LinkedIn</span>
                <span className="contact-link-value">{personal.linkedin.replace('https://', '')}</span>
              </a>
              <a href={personal.github} target="_blank" rel="noreferrer" className="contact-link">
                <span className="contact-link-label">GitHub</span>
                <span className="contact-link-value">{personal.github.replace('https://', '')}</span>
              </a>
            </div>
          </div>

          {/* Lado direito: formulário */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-field">
                <input type="text" name="firstName" placeholder="Nome" value={form.firstName} onChange={handleChange} required />
              </div>
              <div className="form-field">
                <input type="text" name="lastName" placeholder="Sobrenome" value={form.lastName} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <input type="email" name="email" placeholder="E-mail" value={form.email} onChange={handleChange} required />
              </div>
              <div className="form-field">
                <input type="tel" name="phone" placeholder="Telefone (opcional)" value={form.phone} onChange={handleChange} />
              </div>
            </div>

            <div className="form-field">
              <textarea name="message" placeholder="Digite sua mensagem aqui..." rows={5} value={form.message} onChange={handleChange} required />
            </div>

            <button type="submit" className="form-submit">
              {sent ? 'Mensagem enviada! ✓' : 'Enviar mensagem'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
