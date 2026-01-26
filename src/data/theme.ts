// Space Theme - Day/Night toggle with cosmic scenery

export const theme = {
  name: 'space',

  // Night mode colors - deep space
  night: {
    background: '#030014',
    backgroundLight: '#0a0a1f',
    backgroundCard: 'rgba(15, 10, 46, 0.8)',
    text: {
      primary: '#e0e7ff',
      secondary: '#c7d2fe',
      muted: '#a5b4fc',
      accent: '#c4b5fd',
    },
    primary: '#8b5cf6',
    primaryLight: '#a78bfa',
    primaryDark: '#6d28d9',
    accent: '#3b82f6',
    glass: {
      background: 'rgba(15, 10, 46, 0.7)',
      border: 'rgba(139, 92, 246, 0.2)',
    },
  },

  // Day mode colors - cosmic dawn / bright nebula
  day: {
    background: '#1e1b4b',
    backgroundLight: '#312e81',
    backgroundCard: 'rgba(49, 46, 129, 0.85)',
    text: {
      primary: '#e0e7ff',
      secondary: '#c7d2fe',
      muted: '#a5b4fc',
      accent: '#c4b5fd',
    },
    primary: '#a78bfa',
    primaryLight: '#c4b5fd',
    primaryDark: '#7c3aed',
    accent: '#60a5fa',
    glass: {
      background: 'rgba(49, 46, 129, 0.7)',
      border: 'rgba(167, 139, 250, 0.3)',
    },
  },

  // Shared cosmic colors
  cosmic: {
    nebulaPurple: { night: '#8b5cf6', day: '#a78bfa' },
    nebulaBlue: { night: '#3b82f6', day: '#60a5fa' },
    nebulaPink: { night: '#ec4899', day: '#f472b6' },
    starWhite: { night: '#ffffff', day: '#fef9c3' },
  },

  // Name effect
  nameGlow: {
    night: {
      text: '#c4b5fd',
      glow: [
        '0 0 5px #a78bfa',
        '0 0 10px #8b5cf6',
        '0 0 20px #8b5cf6',
        '0 0 40px #6d28d9',
      ],
    },
    day: {
      text: '#e0e7ff',
      glow: [
        '0 0 5px #c4b5fd',
        '0 0 10px #a78bfa',
        '0 0 20px #8b5cf6',
        '0 0 40px #7c3aed',
      ],
    },
  },

  gradients: {
    night: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 50%, #4c1d95 100%)',
    day: 'linear-gradient(135deg, #a78bfa 0%, #8b5cf6 50%, #7c3aed 100%)',
  },
}
