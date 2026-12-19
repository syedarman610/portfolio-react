import { Reveal } from './Reveal'

const groups = [
  {
    title: 'Languages',
    items: [
      { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
      { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
      { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
      { name: 'C', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg' },
      { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg' },
    ],
  },
  {
    title: 'Frontend',
    items: [
      { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
      { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg' },
      { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
      { name: 'Framer Motion', icon: 'https://cdn.simpleicons.org/framer/0055FF' },
    ],
  },
  {
    title: 'Backend & Tools',
    items: [
      { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
      { name: 'Express', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg' },
      { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
      { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
      { name: 'REST APIs', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg' },
    ],
  },
]

export function TechStack() {
  return (
    <section className="sec" id="skills">
      <div className="wrap">
        <Reveal className="sh">
          <h2>Languages &amp; Tools</h2>
          <p>Technologies I use to build full-stack, backend-focused applications.</p>
        </Reveal>

        <div className="tech-groups">
          {groups.map((group, gi) => (
            <Reveal className="tech-group" key={group.title} delay={gi * 0.1}>
              <h3 className="tech-group-title">{group.title}</h3>
              <div className="tech-grid">
                {group.items.map((item) => (
                  <div className="tech-card" key={item.name} title={item.name}>
                    <span className="tech-icon">
                      <img
                        src={item.icon}
                        alt={`${item.name} logo`}
                        width="36"
                        height="36"
                        loading="lazy"
                      />
                    </span>
                    <span className="tech-name">{item.name}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
