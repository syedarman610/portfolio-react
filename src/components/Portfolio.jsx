import { Icon } from './Icons'
import { Reveal } from './Reveal'

const projects = [
  {
    title: 'MERN Auth System',
    description: 'A secure authentication system with JWT, password hashing, role-based access, and protected routes.',
    tags: ['Node.js', 'Express', 'MongoDB'],
    colors: ['#10b981', '#065f46'],
  },
  {
    title: 'Task Manager App',
    description: 'A full-stack task manager with CRUD operations, REST API, and a responsive React interface.',
    tags: ['React', 'REST API', 'MongoDB'],
    colors: ['#2dd4bf', '#0f766e'],
  },
  {
    title: 'E-Commerce Backend API',
    description: 'A backend-focused API for products, carts, and orders with validation and secure endpoints.',
    tags: ['Express', 'MongoDB', 'Security'],
    colors: ['#34d399', '#047857'],
  },
  {
    title: 'Personal Portfolio',
    description: 'This portfolio site built with React, focused on clean UI, performance, and secure contact handling.',
    tags: ['React', 'Vite', 'UI'],
    colors: ['#a3e635', '#15803d'],
  },
]

export function Portfolio() {
  return (
    <section className="sec alt" id="portfolio">
      <div className="wrap">
        <Reveal className="sh">
          <h2>Featured Work</h2>
          <p>A selection of projects I’ve built while growing as a full stack developer.</p>
        </Reveal>

        <div className="g3">
          {projects.map((project, index) => (
            <Reveal
              as="a"
              className="card"
              key={project.title}
              delay={index * 0.1}
              href="https://github.com/syedarman610"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="th" style={{ '--a': project.colors[0], '--b': project.colors[1] }} />
              <div className="bd">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <span className="more">
                  View on GitHub<Icon name="arr" />
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
