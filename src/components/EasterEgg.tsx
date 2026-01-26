'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface EasterEggProps {
  trigger: React.ReactNode
  className?: string
}

interface WalkingChicken {
  id: number
  startX: number
  delay: number
  speed: number
  bobOffset: number
}

export default function EasterEgg({ trigger, className = '' }: EasterEggProps) {
  const [chickens, setChickens] = useState<WalkingChicken[]>([])
  const [clickCount, setClickCount] = useState(0)
  const [showMessage, setShowMessage] = useState(false)

  const messages = [
    "Why did the chicken cross the road? 🤔",
    "To debug the other side! 🐛",
    "Bawk bawk! 🐔",
    "Free range code! 🌱",
    "Egg-cellent clicking! 🥚",
  ]

  const spawnChickens = () => {
    setClickCount(prev => prev + 1)

    // Create a line of chickens walking across the screen
    const numChickens = 3 + Math.floor(Math.random() * 3) // 3-5 chickens
    const newChickens: WalkingChicken[] = Array.from({ length: numChickens }, (_, i) => ({
      id: Date.now() + i,
      startX: -10 - (i * 8), // Staggered start positions off-screen
      delay: i * 0.3, // Staggered timing
      speed: 6 + Math.random() * 2, // Slightly varied speeds
      bobOffset: Math.random() * 0.5, // Varied bobbing
    }))

    setChickens(prev => [...prev, ...newChickens])

    // Show a fun message occasionally
    if (clickCount > 0 && clickCount % 3 === 0) {
      setShowMessage(true)
      setTimeout(() => setShowMessage(false), 3000)
    }

    // Remove chickens after they've crossed
    setTimeout(() => {
      setChickens(prev => prev.filter(c => !newChickens.find(nc => nc.id === c.id)))
    }, 10000)
  }

  return (
    <>
      <span
        onClick={spawnChickens}
        className={`cursor-pointer hover:scale-110 transition-transform inline-block ${className}`}
        title="Why did the chicken cross the road?"
      >
        {trigger}
      </span>

      {/* Fun message popup */}
      <AnimatePresence>
        {showMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-32 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full text-sm font-medium z-50 bg-purple-500/20 text-purple-300 border border-purple-500/30"
          >
            {messages[clickCount % messages.length]}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Walking chickens at the bottom of the screen */}
      <div className="fixed bottom-0 left-0 right-0 h-20 pointer-events-none z-40 overflow-hidden">
        <AnimatePresence>
          {chickens.map((chicken) => (
            <motion.div
              key={chicken.id}
              initial={{ x: `${chicken.startX}vw` }}
              animate={{ x: '110vw' }}
              exit={{ opacity: 0 }}
              transition={{
                duration: chicken.speed,
                delay: chicken.delay,
                ease: [0.4, 0, 0.2, 1],
              }}
              className="absolute bottom-4"
            >
              {/* Chicken with walking animation */}
              <motion.div
                animate={{
                  y: [0, -4, 0, -4, 0],
                  rotate: [-3, 3, -3, 3, -3],
                }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                  delay: chicken.bobOffset,
                  ease: [0.4, 0, 0.2, 1],
                }}
                className="text-3xl"
                style={{ filter: 'brightness(0.9)' }}
              >
                🐔
              </motion.div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Optional: Add a "road" line for the chickens */}
        {chickens.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-2 left-0 right-0 h-0.5 bg-gray-700"
          />
        )}
      </div>
    </>
  )
}
