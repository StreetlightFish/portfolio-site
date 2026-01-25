import ParticleBackground from '@/components/ParticleBackground'
import CursorTrail from '@/components/CursorTrail'
import StickyNav from '@/components/StickyNav'
import Hero from '@/components/Hero'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import About from '@/components/About'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background">
      <ParticleBackground />
      <CursorTrail />
      <StickyNav />

      <div className="relative z-10">
        <Hero />
        <Experience />
        <About />
        <Projects />
        <Footer />
      </div>
    </main>
  )
}
