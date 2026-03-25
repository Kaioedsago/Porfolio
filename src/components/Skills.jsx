import { useEffect, useRef } from "react";
import { hardSkills, softSkills, education } from "../data/data";

export default function Skills() {
  const sectionRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    itemsRef.current.forEach((el) => {
      if (el) {
        el.style.opacity = "0";
        el.style.transform = "translateY(20px)";
        el.style.transition = "opacity 0.4s ease, transform 0.4s ease";
      }
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          itemsRef.current.forEach((el, i) => {
            if (el) {
              setTimeout(() => {
                el.style.opacity = "1";
                el.style.transform = "translateY(0)";
              }, i * 60);
            }
          });
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="skills" id="skills" ref={sectionRef}>
      <div className="container">
        <div className="section-label">// skills</div>
        <h2 className="section-title">
          Eu <em> desenrolo com</em>
        </h2>

        <div className="skills-wrapper">
          <div className="skills-col">
            <h3 className="skills-group-title">Hard Skills</h3>
            <div className="skills-grid">
              {hardSkills.map((skill, i) => (
                <div
                  className="skill-item"
                  key={skill.label}
                  style={{ "--clr": skill.color }}
                  ref={(el) => (itemsRef.current[i] = el)}
                >
                  <span className="skill-icon">
                    {/* Aqui é onde a mágica acontece: */}
                    <img
                      src={`https://skillicons.dev/icons?i=${skill.icon}`}
                      alt={skill.label}
                      width="40" 
                    />
                  </span>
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
          </div>
        </div>
      </div>
    </section>
  );
}
