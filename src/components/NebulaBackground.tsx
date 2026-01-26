'use client'

import { useEffect, useState } from 'react'

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000
  return x - Math.floor(x)
}

// Pre-generate particles with deterministic values, rounded for consistency
const NEBULA_PARTICLES = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  x: Math.round(seededRandom(i * 1.7) * 1000) / 10,
  y: Math.round((seededRandom(i * 2.3) * 80 + 10) * 10) / 10,
  size: Math.round(seededRandom(i * 3.1) * 300 + 100),
  opacity: Math.round(seededRandom(i * 4.2) * 120 + 30) / 1000,
  hue: Math.round(seededRandom(i * 5.5) * 40 + 250),
}))

export default function NebulaBackground() {
  const [scrollY, setScrollY] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Calculate opacity - nebula fades out as you scroll down
  const nebulaOpacity = Math.max(0, 1 - scrollY / 700)

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Pure black background */}
      <div className="absolute inset-0 bg-black" />

      {/* Centered purple nebula cluster - fades on scroll */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{ opacity: nebulaOpacity }}
      >
        {/* Scattered nebula particles - only render on client to avoid hydration issues */}
        {mounted && NEBULA_PARTICLES.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: particle.size,
              height: particle.size,
              transform: 'translate(-50%, -50%)',
              background: `radial-gradient(ellipse at center, hsla(${particle.hue}, 70%, 50%, ${particle.opacity}) 0%, hsla(${particle.hue}, 60%, 40%, ${particle.opacity * 0.5}) 40%, transparent 70%)`,
              filter: 'blur(40px)',
            }}
          />
        ))}

        {/* Main nebula core - large central glow */}
        <div
          className="absolute"
          style={{
            left: '50%',
            top: '45%',
            transform: 'translate(-50%, -50%)',
            width: '180vw',
            height: '160vh',
            maxWidth: '2000px',
            maxHeight: '1400px',
            background: `
              radial-gradient(ellipse 45% 40% at 50% 50%, rgba(139, 92, 246, 0.18) 0%, rgba(139, 92, 246, 0.06) 50%, transparent 80%),
              radial-gradient(ellipse 35% 30% at 40% 45%, rgba(167, 139, 250, 0.12) 0%, transparent 60%),
              radial-gradient(ellipse 40% 35% at 60% 55%, rgba(124, 58, 237, 0.1) 0%, transparent 65%)
            `,
          }}
        />

        {/* Secondary scattered glows for depth */}
        <div
          className="absolute"
          style={{
            left: '25%',
            top: '35%',
            transform: 'translate(-50%, -50%)',
            width: '60vw',
            height: '50vh',
            maxWidth: '800px',
            maxHeight: '600px',
            background: 'radial-gradient(ellipse 50% 45% at 50% 50%, rgba(196, 181, 253, 0.08) 0%, transparent 70%)',
          }}
        />

        <div
          className="absolute"
          style={{
            left: '75%',
            top: '55%',
            transform: 'translate(-50%, -50%)',
            width: '50vw',
            height: '45vh',
            maxWidth: '700px',
            maxHeight: '500px',
            background: 'radial-gradient(ellipse 55% 50% at 50% 50%, rgba(139, 92, 246, 0.07) 0%, transparent 65%)',
          }}
        />

        {/* Subtle pink/magenta accents scattered */}
        <div
          className="absolute"
          style={{
            left: '60%',
            top: '40%',
            transform: 'translate(-50%, -50%)',
            width: '40vw',
            height: '35vh',
            maxWidth: '500px',
            maxHeight: '400px',
            background: 'radial-gradient(ellipse 45% 40% at 50% 50%, rgba(236, 72, 153, 0.05) 0%, transparent 60%)',
          }}
        />

        <div
          className="absolute"
          style={{
            left: '35%',
            top: '60%',
            transform: 'translate(-50%, -50%)',
            width: '35vw',
            height: '30vh',
            maxWidth: '450px',
            maxHeight: '350px',
            background: 'radial-gradient(ellipse 50% 45% at 50% 50%, rgba(219, 39, 119, 0.04) 0%, transparent 55%)',
          }}
        />

        {/* Outer diffuse glow */}
        <div
          className="absolute"
          style={{
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            width: '200vw',
            height: '180vh',
            maxWidth: '2400px',
            maxHeight: '1800px',
            background: 'radial-gradient(ellipse 50% 45% at 50% 50%, transparent 20%, rgba(139, 92, 246, 0.03) 50%, transparent 80%)',
          }}
        />
      </div>

      {/* Subtle vignette for depth */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 70% 70% at 50% 50%, transparent 0%, rgba(0, 0, 0, 0.5) 100%)',
        }}
      />
    </div>
  )
}
