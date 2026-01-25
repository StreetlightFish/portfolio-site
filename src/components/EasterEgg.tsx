'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface EasterEggProps {
  trigger: React.ReactNode
  className?: string
}

export default function EasterEgg({ trigger, className = '' }: EasterEggProps) {
  const [chickens, setChickens] = useState<{ id: number; x: number; y: number }[]>([])

  const spawnChickens = (e: React.MouseEvent) => {
    const rect = (e.target as HTMLElement).getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const newChickens = Array.from({ length: 4 }, (_, i) => ({
      id: Date.now() + i,
      x: centerX + (Math.random() - 0.5) * 100,
      y: centerY,
    }))

    setChickens((prev) => [...prev, ...newChickens])

    // Remove chickens after animation
    setTimeout(() => {
      setChickens((prev) => prev.filter((c) => !newChickens.find((nc) => nc.id === c.id)))
    }, 2000)
  }

  return (
    <>
      <span
        onClick={spawnChickens}
        className={`cursor-pointer hover:scale-110 transition-transform inline-block ${className}`}
        title="Click me!"
      >
        {trigger}
      </span>
      <AnimatePresence>
        {chickens.map((chicken) => (
          <motion.div
            key={chicken.id}
            initial={{ x: chicken.x, y: chicken.y, scale: 0, rotate: 0 }}
            animate={{
              y: chicken.y - 150,
              scale: [0, 1.5, 1],
              rotate: [0, -20, 20, -10, 10, 0],
            }}
            exit={{ opacity: 0, scale: 0, y: chicken.y - 200 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="fixed text-4xl pointer-events-none z-50"
            style={{ left: 0, top: 0 }}
          >
            🐔
          </motion.div>
        ))}
      </AnimatePresence>
    </>
  )
}
