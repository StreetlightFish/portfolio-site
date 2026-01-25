'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useSpring } from 'framer-motion'

interface ParticleNameProps {
  text: string
  className?: string
}

interface LetterProps {
  char: string
  index: number
  mouseX: number
  mouseY: number
}

function Letter({ char, index, mouseX, mouseY }: LetterProps) {
  const letterRef = useRef<HTMLSpanElement>(null)

  // Softer, more fluid spring
  const springConfig = { stiffness: 100, damping: 20, mass: 0.8 }
  const x = useSpring(0, springConfig)
  const y = useSpring(0, springConfig)
  const rotate = useSpring(0, springConfig)
  const scale = useSpring(1, { stiffness: 200, damping: 20 })

  useEffect(() => {
    if (!letterRef.current) return

    const letterRect = letterRef.current.getBoundingClientRect()
    const letterCenterX = letterRect.left + letterRect.width / 2
    const letterCenterY = letterRect.top + letterRect.height / 2

    const dx = mouseX - letterCenterX
    const dy = mouseY - letterCenterY
    const distance = Math.sqrt(dx * dx + dy * dy)
    const maxDistance = 100

    if (distance < maxDistance && mouseX > 0 && mouseY > 0) {
      const force = (maxDistance - distance) / maxDistance
      const angle = Math.atan2(dy, dx)

      // Subtle push - max 15px, keeps text readable
      const pushX = -Math.cos(angle) * force * 15
      const pushY = -Math.sin(angle) * force * 10
      const pushRotate = (Math.cos(angle) * force * 8) // Slight tilt

      x.set(pushX)
      y.set(pushY)
      rotate.set(pushRotate)
      scale.set(1 + force * 0.1) // Subtle scale up when close
    } else {
      x.set(0)
      y.set(0)
      rotate.set(0)
      scale.set(1)
    }
  }, [mouseX, mouseY, x, y, rotate, scale])

  if (char === ' ') {
    return <span className="inline-block w-3 md:w-5">&nbsp;</span>
  }

  return (
    <motion.span
      ref={letterRef}
      className="inline-block cursor-default"
      style={{
        x,
        y,
        rotate,
        scale,
      }}
    >
      {char}
    </motion.span>
  )
}

export default function ParticleName({ text, className = '' }: ParticleNameProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    let rafId: number
    let currentX = 0
    let currentY = 0

    const handleMouseMove = (e: MouseEvent) => {
      currentX = e.clientX
      currentY = e.clientY
    }

    // Throttle updates for smoother performance
    const updatePosition = () => {
      setMousePos({ x: currentX, y: currentY })
      rafId = requestAnimationFrame(updatePosition)
    }

    window.addEventListener('mousemove', handleMouseMove)
    rafId = requestAnimationFrame(updatePosition)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  const letters = text.split('')

  return (
    <div className={className}>
      <h1 className="text-5xl md:text-7xl font-bold text-gradient select-none">
        {letters.map((char, index) => (
          <Letter
            key={`${char}-${index}`}
            char={char}
            index={index}
            mouseX={mousePos.x}
            mouseY={mousePos.y}
          />
        ))}
      </h1>
    </div>
  )
}
