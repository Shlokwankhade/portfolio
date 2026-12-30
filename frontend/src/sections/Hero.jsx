import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import HeroScene from '../components/three/HeroScene'

export default function Hero() {
  const [title, setTitle] = useState('')
  const fullTitle = 'Full Stack Developer & 3D Enthusiast'

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      if (i < fullTitle.length) {
        setTitle(fullTitle.slice(0, i + 1))
        i++
      } else {
        clearInterval(interval)
      }
    }, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <HeroScene />
      </div>
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold tracking-tight md:text-7xl"
        >
          <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
            Your Name
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-4 text-xl text-gray-300 md:text-2xl"
        >
          {title}
          <span className="ml-1 animate-pulse">|</span>
        </motion.p>
        <motion.a
          href="#projects"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-8 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 px-8 py-3 font-medium text-white shadow-lg transition hover:scale-105"
        >
          View My Work
        </motion.a>
      </div>
    </section>
  )
}