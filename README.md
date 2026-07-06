# Abhishek Pandey Portfolio

Premium developer portfolio showcasing backend engineering, AI workflow evaluation, and production-ready architectures.

![Next.js](https://img.shields.io/badge/Next.js-16.2.5-black?style=flat&logo=next.js)
![React](https://img.shields.io/badge/React-19.2.4-blue?style=flat&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-06B6D4?style=flat&logo=tailwind-css)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.38-0055FF?style=flat&logo=framer)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat&logo=typescript)

## Project Overview

**[🌍 View Live Deployment](https://portfolio-topaz-beta-91.vercel.app/)**

This is a personal developer portfolio built to showcase engineering capabilities, past projects, and technical experience. It serves as a static, single-page application optimized for performance and visual fidelity. The project heavily utilizes a custom animation system built on Framer Motion and GSAP, ensuring smooth transitions and micro-interactions without compromising accessibility or layout stability. All content is driven by a single structured TypeScript data file for easy updates.

## Architecture Diagram

```mermaid
graph TD
    A[User/Browser] -->|HTTP GET| B[Vercel Edge CDN]
    B --> C[Next.js App Router]
    
    subgraph Frontend Architecture
        C --> D[React 19 Server/Client Components]
        D --> E[Framer Motion Animation Engine]
        D --> F[Tailwind CSS Styling]
    end
    
    subgraph Content Data Layer
        C -->|Static Generation| G[data/portfolio.ts]
    end
```

## Key Features

- **Static Content Generation** — Uses Next.js App Router to statically generate all sections at build time from `data/portfolio.ts`, resulting in near-instant load times.
- **Custom Animation Engine** — Implements a reusable `Reveal` wrapper component using Framer Motion with spring physics and directional variants for entrance animations, alongside a `HoverCard` system for interactive depth.
- **Reduced Motion Support** — Fully integrates `prefers-reduced-motion` media queries natively in both Tailwind CSS and custom keyframes, gracefully degrading animations to static layouts for accessibility.
- **Dynamic CSS Utilities** — Utilizes custom CSS keyframes in `globals.css` (e.g., `avatar-glow`, `cta-pulse`, `shimmer-sweep`) mapped to Tailwind classes for reusable micro-animations across the UI.
- **Responsive Layout Architecture** — Uses a central `SectionShell` wrapper to maintain consistent padding, max-width constraints, and responsive grid behaviors across all 9 portfolio sections.

## Tech Stack

| Layer | Technology | Version | Purpose |
|-------|------------|---------|----------|
| Framework | Next.js | 16.2.5 | App Router, SSR/SSG, Image Optimization |
| UI Library | React | 19.2.4 | Component rendering |
| Styling | Tailwind CSS | 4.0 | Utility-first styling |
| Animation | Framer Motion | 12.38 | Spring-based physics and scroll reveals |
| Animation | GSAP | 3.15.0 | Complex timeline and floating effects |
| Icons | Lucide React | 1.14.0 | Scalable vector icons |
| Primitives | Radix UI | 1.4.3 | Accessible unstyled UI components |

## Project Structure

```text
portfolio/
├── app/
│   ├── globals.css        # Global styles, custom keyframes, utilities
│   ├── layout.tsx         # Root layout, fonts, metadata
│   └── page.tsx           # Main entry point assembling all sections
├── components/
│   ├── motion/            # Reusable Framer Motion wrappers (reveal, hover-card)
│   ├── sections/          # Individual portfolio sections (Hero, About, Projects, etc.)
│   ├── ui/                # Base UI components (Button, etc.)
│   └── section-shell.tsx  # Layout wrapper for sections
├── data/
│   └── portfolio.ts       # Single source of truth for all portfolio content
├── public/                # Static assets (profile image, resume PDF)
└── next.config.ts         # Next.js configuration (Image qualities, Turbopack)
```

## API Reference

*No dynamic API endpoints exist in this project. The portfolio operates entirely as a statically generated frontend application.*

## Database Schema

*No database is used. All content is statically defined and typed in `data/portfolio.ts`.*

## ML Pipeline

*No machine learning pipelines are integrated directly into this repository. (Note: ML projects like CampusSync are showcased within the portfolio content, but their source code is hosted in separate repositories).*

## Environment Variables

*This project does not require any environment variables for local development or production deployment.*

## Getting Started

### Prerequisites
- Node.js 20.x or higher
- npm 10.x or higher

### Installation
```bash
# Clone the repository
git clone https://github.com/Abhishek-Pandey786/portfolio.git

# Navigate to the project directory
cd portfolio

# Install dependencies
npm install
```

### Running Locally
```bash
# Start the development server
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## Docker Setup

*Docker is not required for this project as it is optimized for serverless edge deployment via Vercel.*

## Screenshots / Demo

<a href="https://portfolio-topaz-beta-91.vercel.app/">
  <img src="/public/screenshot.png" alt="Portfolio Screenshot" width="100%" />
</a>

*(Click the image to view the live deployment)*

## Known Limitations

- **Hardcoded Content:** The portfolio data is tightly coupled to the codebase in `data/portfolio.ts`. Updating content requires a new deployment rather than utilizing a headless CMS.
- **No Analytics:** Currently lacks user tracking or pageview analytics integration (e.g., Vercel Analytics or Google Analytics).
- **Single Page Architecture:** As a single-page application, routing is handled entirely via scroll-based anchor links rather than distinct URL paths, which limits deep linking to specific sections for SEO.

## Future Improvements

- Migrate `data/portfolio.ts` to a headless CMS (e.g., Sanity or Contentful) to allow non-code content updates.
- Integrate Vercel Analytics and Speed Insights for production monitoring.
- Add internationalization (i18n) support for multiple languages.
- Implement an interactive terminal component in the Hero section to parse and execute mock commands.

## Author

**Abhishek Pandey**  
- GitHub: [@Abhishek-Pandey786](https://github.com/Abhishek-Pandey786)
