'use client'

import { motion } from 'framer-motion'
import { profile } from '@/data/profile'

// Smooth easing curve - expo out
const smoothEase = [0.16, 1, 0.3, 1]

export default function Mentoring() {
  const { mentoring } = profile

  if (!mentoring) return null

  return (
    <section id="mentoring" className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: smoothEase }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            <span className="text-gradient-night">{mentoring.title}</span>
          </h2>
          <p className="text-center text-xl mb-4 text-purple-400">
            {mentoring.subtitle}
          </p>
          <p className="text-center mb-12 max-w-2xl mx-auto text-gray-400">
            {mentoring.description}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {mentoring.topics.map((topic, index) => (
            <motion.div
              key={topic.title}
              initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: index * 0.08, ease: smoothEase }}
              className="rounded-xl p-6 glass-night card-lift"
            >
              <div className="text-4xl mb-3">{topic.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-white">{topic.title}</h3>
              <p className="text-sm text-gray-400">{topic.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, delay: 0.3, ease: smoothEase }}
          className="text-center"
        >
          <a
            href={mentoring.callToAction.url}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 bg-gradient-to-r from-purple-600 to-purple-400 text-white glow-purple hover:opacity-90 hover:scale-105"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            {mentoring.callToAction.text}
          </a>
        </motion.div>
      </div>
    </section>
  )
}
