<div align="center">

# Creative Developer Portfolio

**An immersive, 3D-powered portfolio template for creative developers**

[![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

[View Live Demo](#) · [Built by LSD Dev Studio](https://lsd.launchsupportdevelop.com/)

<!-- TODO: Add a screenshot or GIF of the portfolio once deployed -->
<!-- <img src="public/screenshot.png" alt="Portfolio Screenshot" width="800" /> -->

</div>

---

## Overview

A sample creative developer portfolio featuring immersive 3D visuals, scroll-driven animations, and a dark glass-morphism aesthetic. Built as a showcase project by **[LSD Dev Studio](https://lsd.launchsupportdevelop.com/)** to demonstrate modern frontend capabilities.

## Live Demo

> **Coming soon** — Update this link once deployed: [https://your-domain.com](#)

## Features

- **Interactive 3D hero scene** — Floating geometry and particle fields powered by React Three Fiber + Three.js
- **Orbital skills visualization** — Custom SkillsOrrery component with animated 3D skill nodes
- **Scroll-driven animations** — Smooth section transitions and reveals with Framer Motion
- **Responsive design** — Full mobile support with graceful fallbacks for 3D content
- **Reduced motion support** — Respects `prefers-reduced-motion` for accessibility
- **Dynamic blog section** — Data-driven blog cards with animated layouts
- **Resume timeline** — Interactive experience timeline with scroll animations
- **Dark theme with glass morphism** — Cohesive visual design with frosted-glass UI elements
- **Ambient music player** — Optional background audio with playback controls
- **Cursor spotlight effect** — Subtle interactive lighting that follows the cursor
- **Noise overlay texture** — Film-grain aesthetic layer for visual depth

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **Next.js** | 16 | App Router, SSR, file-based routing |
| **React** | 19 | UI components and hooks |
| **TypeScript** | Strict | Type safety across the codebase |
| **Tailwind CSS** | v4 | Utility-first styling via `@theme` config |
| **Three.js** | 0.183 | 3D rendering engine |
| **React Three Fiber** | 9.x | Declarative Three.js for React |
| **Framer Motion** | 12.x | Scroll and layout animations |
| **Lucide React** | Latest | Icon library |

## Getting Started

```bash
# Clone the repository
git clone https://github.com/your-username/my-portfolio.git
cd my-portfolio

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Other Commands

```bash
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout (fonts, metadata)
│   ├── page.tsx            # Home page
│   └── globals.css         # Tailwind v4 theme config
├── components/
│   ├── layout/             # Navbar, Footer, SectionWrapper
│   ├── sections/           # Hero, Skills, Resume, Blog sections
│   ├── three/              # 3D components (HeroScene, SkillsOrrery, ParticleField)
│   └── ui/                 # Reusable UI (Button, AnimatedText, MusicPlayer, etc.)
├── data/                   # Portfolio content (personal info, skills, experience, blog)
├── lib/                    # Animation configs and custom hooks
└── public/                 # Static assets (icons, resume PDF)
```

## Customization

All portfolio content is centralized in the `data/` directory for easy editing:

| File | Content |
|---|---|
| `data/personal.ts` | Name, bio, social links, contact info |
| `data/skills.ts` | Skills and proficiency levels |
| `data/experience.ts` | Work history and resume timeline entries |
| `data/blog-posts.ts` | Blog post titles, summaries, and metadata |

Update these files with your own information — no need to touch component code.

---

<div align="center">

## Built by LSD Dev Studio

<a href="https://lsd.launchsupportdevelop.com/">
  <img src="https://img.shields.io/badge/LSD_Dev_Studio-Visit_Us-blueviolet?style=for-the-badge" alt="LSD Dev Studio" />
</a>

**Your search ends here.**

[LSD Dev Studio](https://lsd.launchsupportdevelop.com/) takes your ideas from concept to launch. We design, develop, and deploy modern web experiences — from portfolio sites and SaaS products to full-stack applications with immersive interfaces.

[Get in touch →](https://lsd.launchsupportdevelop.com/)

</div>

---

## License

This project is licensed under the [MIT License](LICENSE).
