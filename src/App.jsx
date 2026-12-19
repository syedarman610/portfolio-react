import { Icons } from './components/Icons'
import { Loader } from './components/Loader'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Education } from './components/Education'
import { TechStack } from './components/TechStack'
import { Portfolio } from './components/Portfolio'
import { Testimonials } from './components/Testimonials'
import { Contact, Footer } from './components/Contact'

export default function App() {
  return (
    <>
      <Loader />
      <Icons />
      <Nav />
      <main>
        <Hero />
        <About />
        <Education />
        <TechStack />
        <Portfolio />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
