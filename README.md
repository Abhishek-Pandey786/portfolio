# Abhishek Pandey — Portfolio

Personal portfolio website of Abhishek Pandey, a software engineer.

**Live site:** https://portfolio-topaz-beta-91.vercel.app/

## What this is

A single-page portfolio site built with Next.js. The page has these sections, in order:
hero, about, technical skills, experience, featured projects, additional projects,
education, resume (PDF download), contact and footer. A header provides anchor links
to the sections, including a menu for small screens.

- All pages are generated statically. The build output lists `/`, `/_not-found` and
  `/opengraph-image` as static.
- `app/opengraph-image.tsx` generates the social preview image (1200×630).
- The CampusSync case study has a screenshot gallery with previous/next buttons,
  thumbnails and an "Open full size" link.
- The site uses a dark theme.

There is no backend, database or API of its own, and the code reads no environment
variables.

## Tech stack

- Next.js (App Router)
- React
- TypeScript (strict mode)
- Tailwind CSS
- Framer Motion (scroll reveals, header and section-index motion)
- lucide-react (icons)
- Fonts: Space Grotesk and JetBrains Mono, loaded through `next/font`

Exact versions are in `package.json` and `package-lock.json`.

## Project structure

Key files only:

```text
app/
  layout.tsx             Root layout: fonts, dark theme class, page metadata
  page.tsx               Composes the page sections in order
  globals.css            Tailwind import, theme tokens, global styles and animations
  opengraph-image.tsx    Generated social preview image
components/
  sections/              One component per page section, plus the screenshot gallery
  motion/                Framer Motion engine for scroll and load reveals
  site-header.tsx        Header and navigation
  section-index.tsx      Desktop section index
  rule.tsx               Ruled line that draws in
  section-shell.tsx      Shared section layout
  section-heading.tsx    Shared section heading
data/
  portfolio.ts           Most of the site content (see below)
lib/utils.ts             className helper
public/                  profile.jpeg, resume.pdf, projects/campusync/ (screenshots)
next.config.ts           Next.js config (restricts image qualities to 75 and 100)
CLAUDE.md                Instructions for AI coding assistants working in this repository
```

## Where the content lives

Most text (name, navigation, hero, about, skills, experience, projects, education,
resume link, contact details, footer) is in `data/portfolio.ts`. A few things are
elsewhere:

- The CampusSync screenshot list is in `components/sections/projects.tsx`.
- The page title, description and social metadata are in `app/layout.tsx` and
  `app/opengraph-image.tsx`.
- A few labels are written directly in the components.
- Images and the resume PDF are in `public/`.

## Running locally

Requirements: Node.js 20.9 or newer (the current 22 LTS is recommended) and npm (the
repository uses `package-lock.json`).

```bash
git clone https://github.com/Abhishek-Pandey786/portfolio.git
cd portfolio
npm install
npm run dev      # start the development server (the URL is printed in the terminal)
npm run lint     # ESLint
npm run build    # production build (includes type checking)
npm run start    # serve the production build (run npm run build first)
```

## Testing

There is no automated test suite. The only checks are `npm run lint` and
`npm run build`.

## Hosting

The site is hosted on Vercel at the URL above.

## Author

Abhishek Pandey — [GitHub](https://github.com/Abhishek-Pandey786)
