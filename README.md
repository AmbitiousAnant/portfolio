# Anant Thakkur — Personal Engineering Portfolio

Interactive portfolio website for **Anant Thakkur** (AI/ML Developer | Python Backend | Agentic AI), built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Three.js, React Three Fiber, and Drei.

## Features

- **3D Hyperspace Hero (`src/components/hyperspace/`)**: Real-time Three.js / React Three Fiber depth-sorted starfield, warp light streaks, concentric depth rings, pointer parallax, velocity boost on CTA interaction, skippable entrance reveal, off-screen frame pausing, and an automatic WebGL / `prefers-reduced-motion` fallback.
- **Click-Path Navigation (`src/components/navigation/`)**: Fixed glass navigation rail with an animated SVG luminous signal path (`stroke-dashoffset` route beam) connecting clicked navigation items to target sections, plus a lightweight route indicator on mobile and full browser history support.
- **Engineering Identity (`src/components/about/`)**: Core engineering bio, four capability modules, ABES Engineering College (B.Tech CSE – Data Science, CGPA 9.07/10) card, and interactive system topology diagram.
- **Signature 3D Cylindrical Project Carousel (`src/components/projects/`)**: Drag-to-rotate 3D orbital cylinder with inertia, Prev/Next buttons, keyboard `ArrowLeft`/`ArrowRight` navigation, mobile swipe deck, original project visual mockups, and full 8-part technical architecture breakdown for:
  - **01 — SENTINEL V4** (Ongoing R&D, explicit Stage 0 synthetic evaluation disclaimer)
  - **02 — PRINT STUDIO** (Live campus full-stack product)
  - **03 — TRINETRA** (1st Place — BharatCode Build League 2026, collaborative attribution)
  - **04 — STAGE-0 RESEARCH** (Empirical PHQ-9 & split-conformal research archive)
- **Experience Beyond Code (`src/components/experience/`)**: Scroll-linked glowing timeline detailing Technical Lead (Ascendant Agents — NSUT) and Marketing & Sponsorship Member (E-Cell, ABES Engineering College).
- **Interactive Skill Universe (`src/components/skills/`)**: Connected-node skill matrix across Programming, Backend & Data, Generative AI, Machine Learning, and Frontend & Deployment with zero fabricated proficiency ratings.
- **Achievements & Contact (`src/components/achievements/`, `src/components/contact/`)**: Verified competition placements, certifications, one-click email copy, `mailto:` link, and GitHub/LinkedIn links.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5
- **UI & Styling**: React 19, Tailwind CSS 4, Lucide React
- **Typography**: Space Grotesk, Inter, IBM Plex Mono
- **3D Graphics**: Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`)
- **Motion**: Framer Motion

## Installation & Local Development

### Prerequisites

- Node.js 20+ (tested on Node.js 22.19.0)
- npm 10+

### 1. Install Dependencies

```bash
npm install
```

### 2. Optional Environment Configuration

No secret keys or external API credentials are required to run this portfolio. Optionally copy `.env.example` to `.env.local` to customize the canonical site URL for Open Graph metadata, `sitemap.xml`, and `robots.txt`:

```bash
cp .env.example .env.local
```

### 3. Run Local Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Type Check & Production Build

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Deploying to Vercel

1. Push this repository to GitHub (excluding `.env.local` and `node_modules`).
2. Import the repository in the Vercel Dashboard or deploy via Vercel CLI (`vercel`).
3. Keep the default **Next.js** framework preset (`npm run build`).
4. Optionally add `NEXT_PUBLIC_SITE_URL` in Vercel Project Settings -> Environment Variables pointing to your production domain (e.g., `https://anantthakkur.dev`).
