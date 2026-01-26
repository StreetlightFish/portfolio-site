'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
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
  const [currentInterval, setCurrentInterval] = useState(interval)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const startTimer = useCallback((duration: number) => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
    }
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length)
      // Reset to normal interval after the extended one
      if (duration !== interval) {
        setCurrentInterval(interval)
      }
    }, duration)
  }, [items.length, interval])

  useEffect(() => {
    startTimer(currentInterval)
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [currentInterval, startTimer])

  const handleClick = (index: number) => {
    if (index === activeIndex) return

    setActiveIndex(index)
    // Double the interval for the next rotation
    setCurrentInterval(interval * 2)
    startTimer(interval * 2)
  }

  return (
    <div className={`flex flex-wrap justify-center gap-x-6 gap-y-3 ${className}`}>
      {items.map((item, index) => (
        <button
          key={item}
          onClick={() => handleClick(index)}
          className="relative cursor-pointer bg-transparent border-none p-0"
        >
          <span
            className={`text-lg md:text-xl font-medium transition-colors duration-500 ${
              index === activeIndex ? 'text-white' : 'text-gray-600 hover:text-gray-400'
            }`}
          >
            {item}
          </span>
          {index === activeIndex && (
            <motion.div
              layoutId="highlight"
              className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 via-purple-400 to-purple-400"
              initial={false}
              transition={{
                type: 'spring',
                stiffness: 200,
                damping: 25,
                mass: 0.8,
              }}
            />
          )}
          {index === activeIndex && (
            <motion.div
              layoutId="glow"
              className="absolute -inset-2 rounded-lg bg-purple-500/10 -z-10"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            />
          )}
        </button>
      ))}
    </div>
  )
}
