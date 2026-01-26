'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type TimeOfDay = 'day' | 'night'

interface ThemeContextType {
  timeOfDay: TimeOfDay
  toggleTimeOfDay: () => void
  isTransitioning: boolean
  mounted: boolean
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('night')
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Check for saved preference
    const saved = localStorage.getItem('space-time') as TimeOfDay
    if (saved) {
      setTimeOfDay(saved)
    }
  }, [])

  const toggleTimeOfDay = () => {
    setIsTransitioning(true)

    // Start transition animation
    setTimeout(() => {
      setTimeOfDay(prev => {
        const next = prev === 'day' ? 'night' : 'day'
        localStorage.setItem('space-time', next)
        return next
      })
    }, 1500) // Halfway through the arc animation

    setTimeout(() => {
      setIsTransitioning(false)
    }, 3000) // Full animation duration
  }

  return (
    <ThemeContext.Provider value={{ timeOfDay, toggleTimeOfDay, isTransitioning, mounted }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
