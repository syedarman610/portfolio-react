import { Reveal } from './Reveal'

const reviews = [
  {
    quote: 'Arman delivered our backend API on time and handled everything professionally. The code was clean, secure, and easy to integrate with our frontend.',
    name: 'Ahmed Khan',
    role: 'Business Owner, Lahore',
    initials: 'AK',
  },
  {
    quote: 'Great experience working with him. He built our MERN stack dashboard with solid authentication and smooth performance. Highly recommended.',
    name: 'Fatima Malik',
    role: 'Project Manager, Karachi',
    initials: 'FM',
  },
  {
    quote: 'Very reliable developer with strong backend skills. He understood our requirements quickly and delivered a secure, well-structured solution.',
    name: 'Usman Raza',
    role: 'Startup Founder, Islamabad',
    initials: 'UR',
  },
]

function Stars() {
  return (
    <div className="stars" aria-label="5 out of 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg className="st" key={i} aria-hidden="true"><use href="#star" /></svg>
      ))}
    </div>
  )
}

export function Testimonials() {
  return (
    <section className="sec" id="testimonials">
      <div className="wrap">
        <Reveal className="sh">
          <h2>Client Reviews</h2>
          <p>Feedback from people I’ve worked with.</p>
        </Reveal>

        <div className="g3">
          {reviews.map((item, index) => (
            <Reveal as="figure" className="card q" key={item.name} delay={index * 0.1}>
              <Stars />
              <p>{item.quote}</p>
              <figcaption className="who">
                <span className="av">{item.initials}</span>
                <div>
                  <b>{item.name}</b>
                  <span>{item.role}</span>
                </div>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
