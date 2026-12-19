import { useState } from 'react'
import { Icon } from './Icons'
import { Reveal } from './Reveal'

const EMAIL = 'bsyed0915@gmail.com'
const GITHUB = 'https://github.com/syedarman610'
const LINKEDIN = 'https://www.linkedin.com/in/syed-arman-shah-16a5b3377/'
const EMAIL_PAGE = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}`

export function Contact() {
  const [status, setStatus] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const fd = new FormData(form)

    // Honeypot: bots fill hidden fields, humans don't.
    if (fd.get('company')) return

    const name = String(fd.get('name') || '').trim()
    const email = String(fd.get('email') || '').trim()
    const subject = String(fd.get('subject') || '').trim()
    const message = String(fd.get('message') || '').trim()

    if (!name || !email || !subject || !message) {
      setStatus({ ok: false, text: 'Please fill in all fields.' })
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ ok: false, text: 'Please enter a valid email address.' })
      return
    }
    if (message.length > 3000) {
      setStatus({ ok: false, text: 'Message is too long (max 3000 characters).' })
      return
    }

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Subject: ${subject}`,
      '',
      message,
    ].join('\n')

    // Opens the visitor's mail client with a prefilled professional email.
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Portfolio inquiry: ${subject}`)}&body=${encodeURIComponent(body)}`
    setStatus({ ok: true, text: 'Your email app should open now. If it did not, email me directly at ' + EMAIL })
    form.reset()
  }

  const scheduleUrl = `mailto:${EMAIL}?subject=${encodeURIComponent('Meeting request: Schedule a call')}&body=${encodeURIComponent('Hi Syed,\n\nI would like to schedule a call. Please let me know your available times.\n\nThanks,')}`

  return (
    <section className="sec" id="contact" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal className="box" style={{ padding: '56px 32px' }}>
          <h2>Let’s Work Together</h2>
          <p>
            Have a project in mind or just want to say hello? Send me a message below or schedule a call — I’d love to hear from you.
          </p>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            {/* Honeypot field (hidden from humans) */}
            <input className="hp" type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />

            <div className="f-row">
              <label htmlFor="contact-name">Your name</label>
              <input id="contact-name" name="name" type="text" autoComplete="name" maxLength={100} required placeholder="e.g. John Doe" />
            </div>
            <div className="f-row">
              <label htmlFor="contact-email">Your email</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={150} required placeholder="you@example.com" />
            </div>
            <div className="f-row">
              <label htmlFor="contact-subject">Subject</label>
              <input id="contact-subject" name="subject" type="text" maxLength={150} required placeholder="What is this about?" />
            </div>
            <div className="f-row">
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" rows={5} maxLength={3000} required placeholder="Tell me about your project..." />
            </div>

            <div className="cta" style={{ justifyContent: 'center' }}>
              <button className="btn wht" type="submit">
                <Icon name="mail" />Send Message
              </button>
              <a className="btn ghost" href={scheduleUrl}>
                <Icon name="cal" />Schedule a Call
              </a>
            </div>

            {status && (
              <p className={`form-status ${status.ok ? 'ok' : 'err'}`} role="status">{status.text}</p>
            )}
          </form>
        </Reveal>

        <div className="contact-cards">
          <Reveal
            as="a"
            className="contact-card"
            href={EMAIL_PAGE}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              e.preventDefault()
              window.open(EMAIL_PAGE, '_blank', 'noopener,noreferrer')
            }}
          >
            <span className="cc-icon"><Icon name="mail" /></span>
            <span className="cc-label">Email</span>
            <span className="cc-value">{EMAIL}</span>
          </Reveal>
          <Reveal
            as="a"
            className="contact-card"
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            delay={0.08}
            onClick={(e) => {
              e.preventDefault()
              window.open(GITHUB, '_blank', 'noopener,noreferrer')
            }}
          >
            <span className="cc-icon"><Icon name="gh" /></span>
            <span className="cc-label">GitHub</span>
            <span className="cc-value">syedarman610</span>
          </Reveal>
          <Reveal
            as="a"
            className="contact-card"
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            delay={0.16}
            onClick={(e) => {
              e.preventDefault()
              window.open(LINKEDIN, '_blank', 'noopener,noreferrer')
            }}
          >
            <span className="cc-icon"><Icon name="li" /></span>
            <span className="cc-label">LinkedIn</span>
            <span className="cc-value">Syed Arman Shah</span>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return <footer>© 2026 Syed Arman Shah. All rights reserved.</footer>
}
