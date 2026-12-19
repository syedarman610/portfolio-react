import { Reveal } from './Reveal'

const education = [
  {
    school: 'Peshawar Model School Boys 2',
    degree: 'Secondary School Certificate (SSC)',
    period: '2020 – 2022',
    logo: '/logos/peshawar-model.png',
    location: 'Peshawar, Pakistan',
    current: false,
  },
  {
    school: 'Hadaf Group of Colleges',
    degree: 'Higher Secondary School Certificate (HSSC)',
    period: '2022 – 2024',
    logo: '/logos/hadaf.webp',
    location: 'Peshawar, Pakistan',
    current: false,
  },
  {
    school: 'University of Engineering & Technology (UET)',
    degree: "Bachelor's Degree",
    period: '2024 – Present',
    logo: '/logos/uet-peshawar.png',
    location: 'Peshawar, Pakistan',
    current: true,
  },
]

export function Education() {
  return (
    <section className="sec alt" id="education">
      <div className="wrap">
        <Reveal className="sh">
          <h2>Education</h2>
          <p>My academic journey and qualifications.</p>
        </Reveal>

        <div className="edu-list">
          {education.map((item, index) => (
            <Reveal className="edu-card" key={item.school} delay={index * 0.1}>
              <div className="edu-logo">
                <img src={item.logo} alt={`${item.school} logo`} width="56" height="56" loading="lazy" />
              </div>
              <div className="edu-body">
                <div className="edu-top">
                  <div>
                    <h3 className="edu-school">{item.school}</h3>
                    <p className="edu-degree">{item.degree}</p>
                  </div>
                  <div className="edu-meta">
                    <span className="edu-period">{item.period}</span>
                    {item.current && (
                      <span className="edu-active">
                        <span className="edu-dot" aria-hidden="true" />
                        Active
                      </span>
                    )}
                  </div>
                </div>
                <p className="edu-loc">
                  <svg className="ic" aria-hidden="true" style={{ width: 14, height: 14 }}><use href="#pin" /></svg>
                  {item.location}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
