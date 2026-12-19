import { Reveal } from './Reveal'

const skills = [
  { name: 'Backend development (Node.js / Express)', value: 92 },
  { name: 'MongoDB & database design', value: 88 },
  { name: 'React.js frontend', value: 85 },
  { name: 'REST APIs & authentication', value: 90 },
  { name: 'Security & best practices', value: 82 },
]

export function About() {
  return (
    <section className="sec" id="about">
      <div className="wrap">
        <Reveal className="sh">
          <h2>About Me</h2>
          <p>Background, skills and the journey so far.</p>
        </Reveal>

        <div className="grid2 about">
          <Reveal>
            <h3 className="sub">My journey</h3>
            <p>
              I’m Syed Arman Shah, a Full Stack Developer based in Peshawar, Pakistan with 3 years of experience building web applications using the MERN stack (MongoDB, Express, React, Node.js).
            </p>
            <p>
              I’m backend-focused and enjoy designing solid APIs, data models, and secure authentication flows, while also delivering clean, responsive interfaces on the front end. I care about writing maintainable code and building products that are reliable and safe to use.
            </p>
            <div className="stats">
              <div><b>0</b><span>Clients (so far)</span></div>
              <div><b>4</b><span>Projects built</span></div>
              <div><b>3</b><span>Years experience</span></div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <h3 className="sub">Skills</h3>
            {skills.map((skill) => (
              <div className="sk" key={skill.name}>
                <div>
                  <span>{skill.name}</span>
                  <span>{skill.value}%</span>
                </div>
                <i style={{ '--w': `${skill.value}%` }} />
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
