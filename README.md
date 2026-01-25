# Brian Lesnak - Portfolio Website

A modern, performant portfolio website built with Next.js, featuring a dark purple neon theme, whimsical animations, and containerized deployment.

## Features

- **Neon Sign Name** - Purple glowing text with random letter flickers (the 'a' and 's' flicker independently like a real neon sign)
- **Dark Theme** - Sleek black and purple color scheme with glassmorphism effects
- **Sticky Navigation** - Name appears in upper left and social links in upper right when scrolling
- **Floating Particles** - Interactive purple particle background that reacts to mouse movement
- **Cursor Sparkles** - Subtle sparkle trail following the cursor
- **Rotating Highlights** - Role titles with animated highlighting
- **Responsive Design** - Looks great on desktop, tablet, and mobile
- **Containerized** - Docker support for easy deployment anywhere

## Tech Stack

| Technology | Purpose |
|------------|---------|
| [Next.js 16](https://nextjs.org/) | React framework with App Router |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling |
| [Framer Motion](https://www.framer.com/motion/) | Animations |
| [Docker](https://www.docker.com/) | Containerization |

## Sections

1. **Hero** - Neon sign name with flickering effect, rotating role highlights
2. **Experience** - Timeline of professional roles with Robert Frost quote
3. **Meet My Other Team** - Family section (wife, 3 kids, dog, cat, 4 chickens with Easter egg!)
4. **Projects** - Project showcase grid
5. **Footer** - Built with credits

## Quick Start

### Prerequisites

- Node.js 18+ (recommended: 20 LTS)
- npm or yarn
- Docker (optional, for containerized deployment)

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
# Build the application
npm run build

# Start production server
npm run start
```

## Docker Deployment

### Build and Run Container

```bash
# Build the Docker image
docker build -t portfolio .

# Run the container
docker run -p 3000:3000 portfolio
```

### Using Docker Compose

```bash
# Production mode
docker-compose up -d

# Development mode (with hot reload)
docker-compose --profile dev up dev
```

### Cloud Deployment

The container is ready for deployment on:
- **AWS** - ECS, EKS, or App Runner
- **Google Cloud** - Cloud Run or GKE
- **Azure** - Container Instances or AKS
- **Oracle Cloud** - Container Instances or OKE
- **DigitalOcean** - App Platform or Kubernetes

## Project Structure

```
portfolio-site/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with fonts and metadata
│   │   ├── page.tsx            # Main landing page
│   │   └── globals.css         # Global styles and Tailwind config
│   ├── components/
│   │   ├── Hero.tsx            # Hero section with neon name + roles
│   │   ├── NeonName.tsx        # Flickering neon sign name effect
│   │   ├── RotatingHighlight.tsx # Animated role highlighting
│   │   ├── Experience.tsx      # Timeline of work experience
│   │   ├── Projects.tsx        # Project showcase grid
│   │   ├── About.tsx           # Family section with Easter egg
│   │   ├── Footer.tsx          # Footer with credits
│   │   ├── StickyNav.tsx       # Fixed social links (upper right)
│   │   ├── ParticleBackground.tsx # Floating particle canvas
│   │   ├── CursorTrail.tsx     # Sparkle cursor effect
│   │   └── EasterEgg.tsx       # Chicken animation Easter egg
│   └── data/
│       ├── experience.ts       # Work history data
│       └── projects.ts         # Project showcase data
├── public/                     # Static assets
├── Dockerfile                  # Multi-stage production build
├── docker-compose.yml          # Container orchestration
└── tailwind.config.js          # Tailwind customization
```

## Customization

### Update Personal Information

1. **Experience** - Edit `src/data/experience.ts`
2. **Projects** - Edit `src/data/projects.ts`
3. **Social Links** - Edit `src/components/StickyNav.tsx`
4. **Name** - Edit the `text` prop in `src/components/Hero.tsx`
5. **Metadata** - Edit `src/app/layout.tsx`

### Modify Theme Colors

Edit `tailwind.config.js` to change the color palette:

```javascript
colors: {
  background: '#0a0a0f',        // Main background
  'background-light': '#12121a', // Card backgrounds
  primary: {
    400: '#a855f7',              // Light purple
    500: '#8b5cf6',              // Main purple
    600: '#7c3aed',              // Dark purple
  },
}
```

### Adjust Neon Flicker

Edit `src/components/NeonName.tsx` to change which letters flicker:
- Currently: 'a' in Brian (index 3) and 's' in Lesnak (index 8)
- Modify the `flickerA` and `flickerS` functions and their intervals

### Disable Whimsical Elements

To remove animations for a more professional look:

- **Particles** - Remove `<ParticleBackground />` from `page.tsx`
- **Cursor Trail** - Remove `<CursorTrail />` from `page.tsx`
- **Neon Flicker** - Remove the `useEffect` with flicker logic in `NeonName.tsx`

## Easter Eggs

Click the chickens in the "Meet My Other Team" section for a surprise!

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## License

MIT License - Feel free to use this as a template for your own portfolio.

---

Built with Next.js and Framer Motion
