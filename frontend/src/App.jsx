import { useEffect } from 'react'
import Lenis from 'lenis'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import Contact from './sections/Contact'

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2 })
    let rafId
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  return (
    <main className="relative min-h-screen bg-[#05070D]">
      <Navbar />
      <Hero />
      <Projects />
      <Contact />
    </main>
  )
}