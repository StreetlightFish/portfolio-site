'use client'

import { motion } from 'framer-motion'
import { profile } from '@/data/profile'
import HeroName from './HeroName'
import RotatingHighlight from './RotatingHighlight'

// Smooth easing curve - expo out
const smoothEase = [0.16, 1, 0.3, 1]

export default function Hero() {

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4">
      <div className="text-center z-10 max-w-4xl mx-auto">
        <div className="relative">
          <HeroName text={profile.name} className="mb-6" />
          <RotatingHighlight items={profile.roles} interval={2500} className="mb-8" />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 0.2, ease: smoothEase }}
          className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-gray-300"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 0.4, ease: smoothEase }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <motion.a
            href="#experience"
            className="px-8 py-3 rounded-full font-semibold bg-gradient-to-r from-purple-600 to-purple-400 text-white glow-purple"
            whileHover={{ scale: 1.05, opacity: 0.9 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2, ease: smoothEase }}
          >
            View Experience
          </motion.a>
          <motion.a
            href="#projects"
            className="px-8 py-3 rounded-full font-semibold glass-night text-white hover:border-purple-400"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2, ease: smoothEase }}
          >
            See Projects
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1, ease: smoothEase }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <svg
              className="w-6 h-6 text-purple-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
