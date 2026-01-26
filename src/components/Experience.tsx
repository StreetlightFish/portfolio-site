'use client'

import { motion } from 'framer-motion'
import { profile } from '@/data/profile'
import { experiences } from '@/data/experience'

// Smooth easing curve - expo out
const smoothEase = [0.16, 1, 0.3, 1]

export default function Experience() {

  return (
    <section id="experience" className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: smoothEase }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            <span className="text-gradient-night">Experience</span>
          </h2>
          <p className="text-center mb-6 max-w-2xl mx-auto text-gray-400">
            {profile.experienceIntro}
          </p>
          <blockquote className="text-center mb-8 max-w-2xl mx-auto">
            <p className="text-lg italic border-l-4 border-purple-500 pl-4 py-2 text-gray-300">
              "{profile.experienceQuote.text}"
            </p>
            <cite className="text-sm mt-2 block text-gray-500">— {profile.experienceQuote.author}</cite>
          </blockquote>

          {/* Sector Legend */}
          <div className="flex justify-center gap-6 mb-12">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-500" />
              <span className="text-sm text-gray-400">Commercial</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-sm text-gray-400">Government</span>
            </div>
          </div>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gray-600 via-gray-700 to-transparent md:-translate-x-1/2" />

          {experiences.map((exp, index) => {
            const isCommercial = exp.sector === 'commercial'
            const accentColor = isCommercial ? 'orange' : 'blue'

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7, delay: index * 0.1, ease: smoothEase }}
                className={`relative flex ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } items-center mb-8`}
              >
                {/* Timeline dot - colored by sector */}
                <div
                  className={`absolute left-0 md:left-1/2 w-3 h-3 rounded-full md:-translate-x-1/2 ring-4 ring-black z-10 ${
                    isCommercial ? 'bg-orange-500' : 'bg-blue-500'
                  }`}
                />

                {/* Content card */}
                <div
                  className={`ml-8 md:ml-0 md:w-1/2 ${
                    index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                  }`}
                >
                  <div className={`rounded-xl p-6 card-lift glass-night border-l-2 ${
                    isCommercial ? 'border-l-orange-500/50' : 'border-l-blue-500/50'
                  }`}>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className={`text-sm font-mono ${
                        isCommercial ? 'text-orange-400' : 'text-blue-400'
                      }`}>
                        {exp.period}
                      </span>
                      {exp.highlight && (
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          isCommercial
                            ? 'bg-orange-500/20 text-orange-400'
                            : 'bg-blue-500/20 text-blue-400'
                        }`}>
                          Current
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-bold mb-1 text-white">
                      {exp.title}
                    </h3>
                    <p className={`text-sm mb-3 ${
                      isCommercial ? 'text-orange-400/70' : 'text-blue-400/70'
                    }`}>
                      {exp.organization}
                    </p>
                    <p className="text-sm mb-3 text-gray-300">
                      {exp.description}
                    </p>
                    {exp.bullets && exp.bullets.length > 0 && (
                      <ul className="text-sm mb-4 space-y-2 text-gray-400">
                        {exp.bullets.map((bullet, i) => (
                          <li key={i} className="flex gap-2">
                            <span className={`mt-1 shrink-0 ${
                              isCommercial ? 'text-orange-400' : 'text-blue-400'
                            }`}>•</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-1 rounded-md bg-black/30 text-gray-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
