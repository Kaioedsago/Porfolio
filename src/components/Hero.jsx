import { useEffect, useRef } from 'react'
import { personal } from '../data/data'
import fotoPerfil from '../imgs/perfil.png';

const roles = ['FullStack Developer', 'Frontend Developer', 'Backend Developer', 'Entusiasta']

export default function Hero() {
  const roleRef = useRef(null)

  useEffect(() => {
    let roleIndex = 0
    let charIndex = 0
    let deleting = false
    let timer

    function type() {
      const current = roles[roleIndex]
      if (!deleting) {
        if (roleRef.current) roleRef.current.textContent = current.substring(0, charIndex + 1)
        charIndex++
        if (charIndex === current.length) {
          deleting = true
          timer = setTimeout(type, 2000)
          return
        }
      } else {
        if (roleRef.current) roleRef.current.textContent = current.substring(0, charIndex - 1)
        charIndex--
        if (charIndex === 0) {
          deleting = false
          roleIndex = (roleIndex + 1) % roles.length
        }
      }
      timer = setTimeout(type, deleting ? 50 : 90)
    }

    timer = setTimeout(type, 1500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="hero" id="home">
      <div className="hero-bg">
        <div className="grid-lines" />
        <div className="glow glow-1" />
        <div className="glow glow-2" />
      </div>

      <div className="hero-content">
        <span className="hero-tag">Olá, me chamo</span>
        <h1 className="hero-name">Kaio<br />Eduardo</h1>
        <p className="hero-role" ref={roleRef}>FullStack Developer</p>
        <p className="hero-sub">{personal.sub}</p>

        <div className="hero-socials">
          <a href={personal.instagram} target="_blank" rel="noreferrer" className="social-btn" aria-label="Instagram">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="2" width="20" height="20" rx="5"/>
              <circle cx="12" cy="12" r="5"/>
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
            </svg>
          </a>
          <a href={personal.github} target="_blank" rel="noreferrer" className="social-btn" aria-label="GitHub">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/>
            </svg>
          </a>
          <a href={personal.linkedin} target="_blank" rel="noreferrer" className="social-btn" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/>
              <rect x="2" y="9" width="4" height="12"/>
              <circle cx="4" cy="4" r="2"/>
            </svg>
          </a>
          <a href={personal.whatsapp} target="_blank" rel="noreferrer" className="social-btn" aria-label="WhatsApp">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/>
            </svg>
          </a>
        </div>

        <a href="#about" className="hero-cta">Conheça meu trabalho</a>
      </div>

      <div className="hero-photo">
        <div className="photo-frame">
          <img src={fotoPerfil} alt="Minha foto profissional"  className="photo-img" />
        </div>
      </div>

      <div className="scroll-indicator">
        <span />
      </div>
    </section>
  )
}
