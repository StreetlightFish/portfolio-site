'use client'

import { motion } from 'framer-motion'

interface HeroNameProps {
  text: string
  className?: string
}

export default function HeroName({ text, className = '' }: HeroNameProps) {
  const words = text.split(' ')

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  }

  const letterVariants = {
    hidden: {
      opacity: 0,
      y: 40,
      filter: 'blur(10px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  }

  return (
    <div className={className}>
      <motion.h1
        className="text-5xl md:text-7xl lg:text-8xl font-bold select-none tracking-tight"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {words.map((word, wordIndex) => (
          <span key={wordIndex} className="inline-block">
            {word.split('').map((char, charIndex) => (
              <motion.span
                key={`${wordIndex}-${charIndex}`}
                className="inline-block"
                variants={letterVariants}
                style={{
                  background: 'linear-gradient(135deg, #d4d4d8 0%, #a1a1aa 40%, #9ca3af 70%, #7c7c85 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {char}
              </motion.span>
            ))}
            {wordIndex < words.length - 1 && (
              <span className="inline-block w-3 md:w-5">&nbsp;</span>
            )}
          </span>
        ))}
      </motion.h1>

      {/* Subtle ambient glow under the name */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{
          width: '120%',
          height: '200%',
          background: 'radial-gradient(ellipse 50% 30% at 50% 50%, rgba(139, 92, 246, 0.15) 0%, transparent 70%)',
          zIndex: -1,
        }}
      />
    </div>
  )
}
