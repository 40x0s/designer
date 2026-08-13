# AUREA® — Premium Creative Studio Portfolio

A high-end, fully interactive portfolio website for a designer / creative studio,
built to feel custom-designed rather than template-based.

## Stack

- **Next.js 15** (App Router, fully static / SSG)
- **Tailwind CSS 3**
- **Framer Motion 11**
- **Lenis** (buttery smooth scrolling)
- Self-hosted variable fonts (Fraunces, Space Grotesk, JetBrains Mono)

## Features

- **Hero** with staggered headline reveal, rotating accent word, and magnetic CTAs
- **Featured projects** in an asymmetric editorial masonry grid
- **About** with scroll-highlighted statement, parallax imagery, and count-up stats
- **Services** (Branding, UI/UX, Social Media, Creative Direction) with cursor-following preview
- **Testimonials**, **Process** timeline, and a **Contact** form with success state
- Full **case-study pages** (`/work/[slug]`) — overview, problem, solution, process, tools, final design, results
- Premium **custom cursor**, **preloader**, animated navigation menu, page transitions, film grain, glow gradients
- SEO (metadata, Open Graph, sitemap, robots), accessibility (skip link, ARIA, reduced-motion), and image optimization via `next/image`

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve production build
```

## Structure

```
src/
├── app/                # App Router pages, layout, sitemap/robots
│   └── work/[slug]/    # Case study pages
├── components/         # Reusable UI + page sections
├── lib/                # Content data (projects, testimonials, services)
└── public/images/      # Generated project imagery
```
