'use client'

import { motion } from 'framer-motion'
import { profile } from '@/data/profile'
import EasterEgg from './EasterEgg'

export default function About() {
  const { family } = profile

  return (
    <section id="about" className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            <span className="text-gradient">{family.sectionTitle}</span>
          </h2>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            {family.sectionSubtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-2xl p-8 md:p-10"
        >
          <div className="grid md:grid-cols-2 gap-8">
            {/* Family section */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <span>The Crew</span>
                <span className="text-primary-400">❤️</span>
              </h3>

              <div className="grid grid-cols-3 gap-4 mb-6">
                {family.members.map((member, index) => (
                  <motion.div
                    key={member.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="text-center group"
                  >
                    <div className="text-4xl mb-2 group-hover:scale-125 transition-transform">
                      {member.emoji}
                    </div>
                    <div className="text-sm text-gray-400">{member.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Chickens with Easter Egg */}
              <div className="bg-background-light rounded-xl p-4 text-center">
                <EasterEgg
                  trigger={
                    <span className="text-5xl hover:animate-bounce inline-block cursor-pointer">
                      {Array(family.chickens).fill('🐔').join('')}
                    </span>
                  }
                />
                <p className="text-sm text-gray-400 mt-2">
                  Plus <span className="text-primary-400 font-semibold">{family.chickens} chickens</span>
                  <span className="text-gray-500"> (click them!)</span>
                </p>
              </div>
            </div>

            {/* Personal note */}
            <div className="flex flex-col justify-center">
              <blockquote className="text-lg text-gray-300 leading-relaxed italic border-l-4 border-primary-500 pl-4">
                "{family.quote}"
              </blockquote>

              <div className="mt-6 flex flex-wrap gap-3">
                {family.values.map((value) => (
                  <span
                    key={value}
                    className="px-3 py-1 bg-background text-gray-400 rounded-full text-sm border border-gray-800"
                  >
                    {value}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
