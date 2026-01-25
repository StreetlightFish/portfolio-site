'use client'

import { motion } from 'framer-motion'
import { profile } from '@/data/profile'
import { experiences } from '@/data/experience'

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-gray-400 text-center mb-6 max-w-2xl mx-auto">
            {profile.experienceIntro}
          </p>
          <blockquote className="text-center mb-12 max-w-2xl mx-auto">
            <p className="text-lg text-gray-300 italic border-l-4 border-primary-500 pl-4 py-2">
              "{profile.experienceQuote.text}"
            </p>
            <cite className="text-sm text-gray-500 mt-2 block">— {profile.experienceQuote.author}</cite>
          </blockquote>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500 via-primary-400 to-transparent md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } items-center mb-8`}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-1/2 w-3 h-3 bg-primary-500 rounded-full md:-translate-x-1/2 ring-4 ring-background z-10" />

              {/* Content card */}
              <div
                className={`ml-8 md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                }`}
              >
                <div className="glass glass-hover rounded-xl p-6 card-lift">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-sm text-primary-400 font-mono">
                      {exp.period}
                    </span>
                    {exp.highlight && (
                      <span className="text-xs bg-primary-500/20 text-primary-400 px-2 py-0.5 rounded-full">
                        Current
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    {exp.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-3">
                    {exp.organization}
                  </p>
                  <p className="text-gray-300 text-sm mb-4">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-background-light text-gray-400 px-2 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
