'use client'

import { motion } from 'framer-motion'
import { profile } from '@/data/profile'
import EasterEgg from './EasterEgg'

// Smooth easing curve - expo out
const smoothEase = [0.16, 1, 0.3, 1]

export default function About() {
  const { careerSummary, family, community } = profile

  return (
    <section id="about" className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: smoothEase }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="text-gradient-night">About Me</span>
          </h2>
        </motion.div>

        {/* Career Summary Subsection */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, delay: 0.1, ease: smoothEase }}
          className="mb-12"
        >
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-white">
            <span className="text-purple-400">01.</span>
            <span>{careerSummary.sectionTitle}</span>
          </h3>

          <div className="rounded-2xl p-8 md:p-10 glass-night">
            <div className="space-y-4 mb-8">
              {careerSummary.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-gray-300 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4">
              {careerSummary.highlights.map((highlight, index) => (
                <motion.div
                  key={highlight.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: smoothEase }}
                  className="text-center p-4 rounded-xl bg-black/30"
                >
                  <div className="text-xl md:text-2xl font-bold text-purple-400 mb-1">
                    {highlight.value}
                  </div>
                  <div className="text-xs md:text-sm text-gray-500">
                    {highlight.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Family Subsection */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, delay: 0.15, ease: smoothEase }}
          className="mb-12"
        >
          <h3 className="text-2xl font-bold mb-2 flex items-center gap-3 text-white">
            <span className="text-purple-400">02.</span>
            <span>{family.sectionTitle}</span>
          </h3>
          <p className="text-gray-500 mb-6 ml-10">
            {family.sectionSubtitle}
          </p>

          <div className="rounded-2xl p-8 md:p-10 glass-night">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Family members */}
              <div>
                <h4 className="text-lg font-semibold mb-6 flex items-center gap-2 text-gray-300">
                  <span>The Crew</span>
                  <span className="text-purple-400">❤️</span>
                </h4>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  {family.members.map((member, index) => (
                    <motion.div
                      key={member.label}
                      initial={{ opacity: 0, scale: 0.8, filter: 'blur(4px)' }}
                      whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.08, ease: smoothEase }}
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
                <div className="rounded-xl p-4 text-center bg-black/30">
                  <EasterEgg
                    trigger={
                      <span className="text-5xl hover:animate-bounce inline-block cursor-pointer">
                        {Array(family.chickens).fill('🐔').join('')}
                      </span>
                    }
                  />
                  <p className="text-sm mt-2 text-gray-400">
                    Plus <span className="font-semibold text-purple-400">{family.chickens} chickens</span>
                    <span className="text-gray-500"> (click them!)</span>
                  </p>
                </div>
              </div>

              {/* Personal note */}
              <div className="flex flex-col justify-center">
                <blockquote className="text-lg leading-relaxed italic border-l-4 border-purple-500/50 pl-4 text-gray-400">
                  "{family.quote}"
                </blockquote>

                <div className="mt-6 flex flex-wrap gap-3">
                  {family.values.map((value) => (
                    <span
                      key={value}
                      className="px-3 py-1 rounded-full text-sm border bg-black/30 text-gray-400 border-gray-700"
                    >
                      {value}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Baseball Coaching Section */}
        {community && community.coaching && (
          <motion.div
            initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: 0.2, ease: smoothEase }}
          >
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-white">
              <span className="text-purple-400">03.</span>
              <span>Community</span>
            </h3>

            <div className="rounded-2xl p-8 md:p-10 glass-night">
              <h4 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-300">
                <span>⚾</span>
                <span>{community.coaching.title}</span>
              </h4>
              <p className="text-gray-400 mb-6">{community.coaching.description}</p>
              <div className="flex flex-wrap gap-3">
                {community.coaching.seasons.map((season, index) => (
                  <div
                    key={index}
                    className="px-4 py-2 rounded-lg bg-black/30 border border-purple-500/20"
                  >
                    <div className="text-sm font-semibold text-purple-400">{season.season}</div>
                    <div className="text-xs text-gray-500">{season.level}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
