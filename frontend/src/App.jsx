import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { CursorGlow } from './components/ui'

export default function App() {
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <CursorGlow />
      <Navbar />
      <main>
        <Hero /><About /><Skills /><Projects /><Experience /><Services /><Contact />
      </main>
      <Footer />
    </>
  )
}
