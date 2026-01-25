// Theme configuration - swap this file to change the entire site theme

export const theme = {
  name: 'neon-purple',

  colors: {
    // Main backgrounds
    background: '#0a0a0f',
    backgroundLight: '#12121a',
    backgroundCard: '#1a1a24',

    // Primary accent colors
    primary: {
      50: '#faf5ff',
      100: '#f3e8ff',
      200: '#e9d5ff',
      300: '#d8b4fe',
      400: '#c084fc',
      500: '#a855f7',
      600: '#9333ea',
      700: '#7c3aed',
      800: '#6b21a8',
      900: '#581c87',
    },

    // Text colors
    text: {
      primary: '#ffffff',
      secondary: '#d1d5db',
      muted: '#9ca3af',
      accent: '#c4b5fd',
    },

    // Neon glow colors (for the name effect)
    neon: {
      text: '#c4b5fd',
      textDim: 'rgba(139, 92, 246, 0.3)',
      glow: [
        '0 0 5px #a78bfa',
        '0 0 10px #8b5cf6',
        '0 0 20px #8b5cf6',
        '0 0 40px #7c3aed',
        '0 0 60px #6d28d9',
        '0 0 80px #5b21b6',
      ],
      glowDim: '0 0 2px rgba(139, 92, 246, 0.1)',
    },

    // Accent colors for variety
    accent: {
      pink: '#ec4899',
      blue: '#3b82f6',
    },
  },

  // Which letters flicker in the neon name (indices)
  neonFlicker: {
    letters: [3, 8], // 'a' in Brian, 's' in Lesnak
    intervals: [3200, 4700], // ms between flickers
  },

  // Gradient definitions
  gradients: {
    primary: 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 50%, #ec4899 100%)',
    text: 'linear-gradient(135deg, #8b5cf6, #a855f7, #ec4899)',
  },

  // Glass effect for cards
  glass: {
    background: 'rgba(26, 26, 36, 0.7)',
    border: 'rgba(139, 92, 246, 0.2)',
    borderHover: 'rgba(139, 92, 246, 0.5)',
  },

  // Particle background settings
  particles: {
    count: 50,
    color: {
      hueMin: 250,
      hueMax: 310,
    },
    connectionColor: 'hsla(270, 80%, 60%, 0.15)',
  },

  // Cursor trail colors
  cursorTrail: {
    colors: ['#8b5cf6', '#a855f7', '#ec4899', '#6366f1'],
  },
}
