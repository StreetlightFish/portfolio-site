'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface NeonNameProps {
  text: string
  className?: string
}

export default function NeonName({ text, className = '' }: NeonNameProps) {
  const [flickerStates, setFlickerStates] = useState<{ [key: number]: boolean }>({})
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    // Flicker only the 'a' in Brian (index 3) and 's' in Lesnak (index 8)
    const flickerA = () => {
      setFlickerStates(prev => ({ ...prev, [3]: true }))
      setTimeout(() => setFlickerStates(prev => ({ ...prev, [3]: false })), 45)
      setTimeout(() => setFlickerStates(prev => ({ ...prev, [3]: true })), 90)
      setTimeout(() => setFlickerStates(prev => ({ ...prev, [3]: false })), 130)
      setTimeout(() => setFlickerStates(prev => ({ ...prev, [3]: true })), 160)
      setTimeout(() => setFlickerStates(prev => ({ ...prev, [3]: false })), 230)
    }

    const flickerS = () => {
      setFlickerStates(prev => ({ ...prev, [8]: true }))
      setTimeout(() => setFlickerStates(prev => ({ ...prev, [8]: false })), 55)
      setTimeout(() => setFlickerStates(prev => ({ ...prev, [8]: true })), 100)
      setTimeout(() => setFlickerStates(prev => ({ ...prev, [8]: false })), 155)
      setTimeout(() => setFlickerStates(prev => ({ ...prev, [8]: true })), 185)
      setTimeout(() => setFlickerStates(prev => ({ ...prev, [8]: false })), 260)
    }

    // Independent intervals with different timings
    const intervalA = setInterval(flickerA, 3200 + Math.random() * 1000)
    const intervalS = setInterval(flickerS, 4700 + Math.random() * 1000)

    // Stagger the initial flickers
    setTimeout(flickerA, 1000)
    setTimeout(flickerS, 2500)

    return () => {
      clearInterval(intervalA)
      clearInterval(intervalS)
    }
  }, [text])

  const neonStyle = (isFlickering: boolean) => ({
    color: isFlickering ? 'rgba(139, 92, 246, 0.3)' : '#c4b5fd',
    textShadow: isFlickering
      ? '0 0 2px rgba(139, 92, 246, 0.1)'
      : `
        0 0 5px #a78bfa,
        0 0 10px #8b5cf6,
        0 0 20px #8b5cf6,
        0 0 40px #7c3aed,
        0 0 60px #6d28d9,
        0 0 80px #5b21b6
      `,
    opacity: isFlickering ? 0.4 : 1,
  })

  const letters = text.split('')

  const renderLetters = (small = false) => (
    <>
      {letters.map((char, index) => {
        if (char === ' ') {
          return (
            <span
              key={index}
              className={small ? "inline-block w-1.5" : "inline-block w-3 md:w-5"}
            >
              &nbsp;
            </span>
          )
        }

        const isFlickering = flickerStates[index]

        return (
          <span
            key={index}
            className="inline-block transition-all duration-75"
            style={neonStyle(isFlickering)}
          >
            {char}
          </span>
        )
      })}
    </>
  )

  return (
    <>
      {/* Main hero name */}
      <div className={className}>
        <h1
          className="text-5xl md:text-7xl font-bold select-none"
          style={{ fontFamily: 'var(--font-neon), system-ui, sans-serif' }}
        >
          {renderLetters()}
        </h1>
      </div>

      {/* Sticky corner name */}
      <AnimatePresence>
        {scrolled && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-4 left-4 md:top-6 md:left-6 z-50"
          >
            <a
              href="#"
              className="text-xl md:text-2xl font-bold select-none block hover:scale-105 transition-transform"
              style={{ fontFamily: 'var(--font-neon), system-ui, sans-serif' }}
            >
              {renderLetters(true)}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
