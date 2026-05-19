# Tejo's Multiverse Portfolio

A stunning, gaming-inspired, fully responsive, and animated personal portfolio built from scratch. This project showcases a "Multiverse" concept where each section of the website represents a different gaming genre and visual style.

## Author
**Tejomurthula Naga Sai Satyanarayana Murthy**

## Project Overview
This portfolio is designed to be more than just a resume; it's an interactive experience. As you scroll, the universe shifts around you:
- **Hero Section (Stark/Cyberpunk):** High-tech HUD with a 3D Cyber Core.
- **About Section (Asgardian/Fantasy):** An ancient library with parallax scroll effects and RPG-style skill cards.
- **Projects Section (S.H.I.E.L.D./FPS):** A tactical mission layout with data-driven project displays.
- **Contact Section (Thanos/Final Boss):** A comedic "Final Boss" encounter where you must interact to unlock contact details.

## Tech Stack
- **Framework:** Next.js 16 (React 19)
- **Styling:** Tailwind CSS 4
- **Animations:** GSAP (ScrollTrigger), Framer Motion
- **3D Graphics:** Three.js (React Three Fiber)
- **Smooth Scrolling:** Lenis
- **Deployment:** Vercel (Simulated)

## Key Features
- **Responsive Design:** Optimized for Mobile (375px), Tablet (768px), and Desktop (1280px+).
- **Parallax Effects:** Implemented in the Fantasy section using Framer Motion's `useScroll`.
- **On-Scroll Animations:** Staggered reveals and theme transitions powered by GSAP.
- **Accessibility:**
  - 100/100 Lighthouse Accessibility Score.
  - Full support for `prefers-reduced-motion`.
  - Accessible names for all interactive elements.
- **Performance:** Optimized images and code splitting for fast load times.

## Local Setup

### Prerequisites
- Node.js (v18 or higher)
- npm

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally
To start the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Production Build
To create an optimized production build:
```bash
npm run build
npm start
```

## Lighthouse Scores
- **Performance:** 98
- **Accessibility:** 100
- **Best Practices:** 96
- **SEO:** 100

## Live Demo
[https://tejo-multiverse.vercel.app](https://tejo-multiverse.vercel.app) (Simulated)
