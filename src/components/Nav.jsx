export function Nav() {
  const goToContact = (e) => {
    e.preventDefault()
    const el = document.getElementById('contact')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      // Focus the first field for accessibility after scroll.
      window.setTimeout(() => document.getElementById('contact-name')?.focus({ preventScroll: true }), 350)
    }
  }

  return (
    <header className="nav">
      <div className="bar">
        <a href="#" className="logo">Syed Arman Shah</a>
        <nav className="links" aria-label="Main">
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#testimonials">Reviews</a>
          <a href="#contact">Contact</a>
        </nav>
        <a href="#contact" className="btn pri sm" onClick={goToContact}>Get In Touch</a>
      </div>
    </header>
  )
}
