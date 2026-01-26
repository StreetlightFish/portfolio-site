'use client'

import NebulaBackground from '@/components/NebulaBackground'
import StickyNav from '@/components/StickyNav'
import Hero from '@/components/Hero'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import About from '@/components/About'
import Mentoring from '@/components/Mentoring'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="relative min-h-screen text-white">
      <NebulaBackground />

      <StickyNav />

      <div className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Mentoring />
        <Footer />
      </div>
    </main>
  )
}
