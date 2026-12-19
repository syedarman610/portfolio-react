import { Icon } from './Icons'
import { Reveal } from './Reveal'

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap grid2">
        <Reveal>
          <span className="badge">Open to opportunities</span>
          <h1>Hi, I’m <span className="name-accent">Syed Arman Shah</span></h1>
          <p className="lead">
            Full Stack Developer specializing in the MERN stack. I build secure, reliable web applications end to end, with a strong focus on backend development and clean, maintainable code.
          </p>
          <div className="meta">
            <span><Icon name="pin" />Peshawar, Pakistan</span>
            <span><Icon name="cal" />3 years experience</span>
          </div>
          <div className="cta">
            <a className="btn pri" href="#portfolio">
              View My Work<Icon name="ext" />
            </a>
            {/* Point href at your CV file, e.g. href="/cv.pdf" */}
            <a className="btn out" href="#" download>
              <Icon name="dl" />Download CV
            </a>
          </div>
          <div className="soc">
            <a href="https://github.com/syedarman610" aria-label="GitHub" target="_blank" rel="noopener noreferrer"><Icon name="gh" /></a>
            <a href="https://www.linkedin.com/in/syed-arman-shah-16a5b3377/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><Icon name="li" /></a>
            <a href="mailto:bsyed0915@gmail.com" aria-label="Email"><Icon name="mail" /></a>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="pw">
            <div className="pc">
              <img src="/profile.jpeg" alt="Portrait of Syed Arman Shah" width="212" height="212" />
              <div className="nm">Syed Arman Shah</div>
              <div className="role">Full Stack Developer (MERN)</div>
              <div className="stars" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg className="st" key={i}><use href="#star" /></svg>
                ))}
              </div>
              <p className="rate">Trusted by 5–6 happy clients</p>
            </div>
          </div>
        </Reveal>
      </div>
      <a className="chev" href="#about" aria-label="Scroll down"><Icon name="dn" /></a>
    </section>
  )
}
