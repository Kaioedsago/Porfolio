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

        {/* Cabeçalho centralizado e compacto */}
        <div className="contact-header">
          <div className="section-label">// contato</div>
          <h2 className="contact-title">Me chama aê<br /><em>Podemos bater uma papo</em></h2>
          <p className="contact-intro">
            Aberto a oportunidades, freelas e colaborações.
          </p>
        </div>

        {/* Formulário centralizado */}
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
            <textarea name="message" placeholder="Digite sua mensagem aqui..." rows={4} value={form.message} onChange={handleChange} required />
          </div>

          {/* Links rápidos abaixo do textarea */}
          <div className="contact-quick-links">
            <a href={`mailto:${personal.email}`} className="quick-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 7 10-7"/></svg>
              {personal.email}
            </a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer" className="quick-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              LinkedIn
            </a>
            <a href={personal.github} target="_blank" rel="noreferrer" className="quick-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/></svg>
              GitHub
            </a>
          </div>

          <div className="form-submit-wrap">
            <button type="submit" className="form-submit">
              {sent ? 'Mensagem enviada! ✓' : 'Enviar mensagem'}
            </button>
          </div>
        </form>

      </div>
    </section>
  )
}