'use client'

import { motion } from 'framer-motion'
import { profile } from '@/data/profile'

export default function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-gray-800/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-gray-500 text-sm mb-2">
            {profile.footer.builtWith}
          </p>
          <p className="text-gray-600 text-sm">
            <span className="text-primary-400">{'<'}/</span>
            <span className="text-gray-500">{' with care '}</span>
            <span className="text-primary-400">{'>'}</span>
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
