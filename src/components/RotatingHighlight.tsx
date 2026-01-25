'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

interface RotatingHighlightProps {
  items: string[]
  interval?: number
  className?: string
}

export default function RotatingHighlight({
  items,
  interval = 2500,
  className = '',
}: RotatingHighlightProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length)
    }, interval)

    return () => clearInterval(timer)
  }, [items.length, interval])

  return (
    <div className={`flex flex-wrap justify-center gap-x-6 gap-y-3 ${className}`}>
      {items.map((item, index) => (
        <div key={item} className="relative">
          <span
            className={`text-lg md:text-xl font-medium transition-colors duration-500 ${
              index === activeIndex ? 'text-white' : 'text-gray-600'
            }`}
          >
            {item}
          </span>
          {index === activeIndex && (
            <motion.div
              layoutId="highlight"
              className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-500 via-primary-400 to-accent-pink"
              initial={false}
              transition={{
                type: 'spring',
                stiffness: 350,
                damping: 30,
              }}
            />
          )}
          {index === activeIndex && (
            <motion.div
              layoutId="glow"
              className="absolute -inset-2 rounded-lg bg-primary-500/10 -z-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
          )}
        </div>
      ))}
    </div>
  )
}
