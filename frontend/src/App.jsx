import { useEffect } from 'react'
import Navbar   from './components/layout/Navbar'
import Footer   from './components/layout/Footer'
import Hero     from './components/sections/Hero'
import Projects from './components/sections/Projects'
import Skills   from './components/sections/Skills'
import Contact  from './components/sections/Contact'
import './App.css'

function useScrollReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          io.unobserve(e.target)
        }
      }),
      { threshold: 0.1 }
    )

    const observeNew = () =>
      document.querySelectorAll('.reveal:not(.visible)').forEach(el => io.observe(el))

    observeNew()

    // Re-observe whenever new elements are added (e.g. after async data loads)
    const mo = new MutationObserver(observeNew)
    mo.observe(document.body, { childList: true, subtree: true })

    return () => { io.disconnect(); mo.disconnect() }
  }, [])
}

export default function App() {
  useScrollReveal()

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
