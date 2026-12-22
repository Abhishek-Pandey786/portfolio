# CLAUDE.md — Portfolio repository instructions

Durable instructions for Claude Code. Evolving state lives in `PROJECT_STATUS.md`; read both at the start of every session.

## Project

Personal developer portfolio of **Abhishek Pandey**, an early-career software engineer.
Canonical URL: `https://portfolio-topaz-beta-91.vercel.app/` (Vercel).

## Stack (verified 2026-12-28 against `package.json`; re-check it before relying on versions)

- Next.js 16.4.6, App Router; all routes static (`/`, `/_not-found`, `/opengraph-image`)
- React 19.2.4, TypeScript strict, `@/*` path alias
- Tailwind CSS 4 via CSS + PostCSS (no `tailwind.config` file)
- Framer Motion, lucide-react, clsx, tailwind-merge
- Dev tooling: ESLint 9 with eslint-config-next, TypeScript 5, `@tailwindcss/postcss`
- npm (package-lock.json). No test framework.

## Architecture

- `app/layout.tsx` — metadata, canonical URL, Open Graph and Twitter settings
- `app/opengraph-image.tsx` — generated 1200×630 social image
- `app/page.tsx` — section composition
- `app/globals.css` — design tokens, global styles
- `data/portfolio.ts` — most content. Exceptions: screenshot lists live in `components/sections/projects.tsx`; some labels and metadata are inline in components.
- `components/sections/project-screenshot-gallery.tsx` — reusable gallery (project name, accent, image list)
- `components/section-shell.tsx`, `components/section-heading.tsx`, `components/rule.tsx` — shared section layout (ruled edge, numbered heading)
- `components/motion/motion-provider.tsx` — the one client engine that plays reveals declared with `data-m` attributes; `components/site-header.tsx`, `components/section-index.tsx` — header and desktop section index (they receive their data as props from `app/page.tsx`)
- `public/projects/<project>/` — project screenshots
- `next.config.ts` — image qualities limited to 75 and 100

Section order (approved): Hero → About → Technical Skills → Experience → Featured Projects → Additional Projects → Education → Resume → Contact → Footer.

## Commands

- `npm run lint`
- `npm run build` (includes type checking)
- No `test` script exists. Do not claim tests ran.

## Workflow (non-negotiable)

Inspect → Plan → Implement one scoped task → Verify → Review diff → Report.

- Substantial or ambiguous tasks: propose the approach and wait for approval.
- Never expand scope silently. Note out-of-scope findings in the report instead of fixing them.
- Stay inside this repository. Do not search or read other folders on the machine unless the task says so.
- Every accepted task gets its own commit on a feature branch. Never commit to `main` directly.
- Never push, merge to `main`, or deploy without explicit approval. Pushing to `main` deploys to production (the Vercel production branch is `main`, verified in the Vercel dashboard on 2026-12-04).
- To compare branches or builds, use `git worktree` outside the repository. Never use `git stash` for this.
- Run `git commit` and `git push` as separate commands. Never chain a push after commits.
- Before committing: show `git status` and the staged file list; never stage `.next/`, `node_modules/`, or `.env*`.

## Verification standard

Every report must label findings as one of:
**Verified (command/browser run)** · **Inferred from source** · **Not verified** · **Needs manual testing**.

- Include real command output (at least the tail) for lint and build.
- Visual or responsive changes: check 1440, 768 and 390 px wide when browser automation is available. Otherwise state that checks were source-level only.
- Inspect the final diff before reporting.

## Content rules — never invent anything

No invented features, metrics, experience, test results, business outcomes or repository findings. If a claim cannot be traced to the facts below or to the owner, flag it rather than writing it.

- Headline (exact): **Software Engineer | Python Backend & Full-Stack Development | AI-Integrated Applications**
- Education shows ONLY: **Master of Computer Applications, CHRIST University, 2024–2026**. No BCA, no intermediate entries.
- Experience: Ethara AI — LLM Post-Training Intern, Jan 27 – May 12, 2026, Remote. Data preparation and evaluation supporting LLM post-training. Evaluated outputs for correctness, reasoning, instruction following and safety. Analysed failures and edge cases. *Contributed to* evaluation guidelines, SOPs and quality benchmarks. No volumes, percentages or impact claims.
- Position as early-career. Never senior, never "AI researcher".

### CampusSync (featured, cyan accent)

Python, FastAPI, PostgreSQL, React, Docker, Alembic, JWT, bcrypt, scikit-learn, Gemini API, SMTP.
29 REST endpoints across 5 routers · JWT + bcrypt · PostgreSQL schema for 6 workflow stages + audit logging · 19 engineered features · 5 classifiers evaluated · best: Logistic Regression, 98.68% accuracy, F1 0.9756 · ML inference REST endpoint · Gemini 2.0 Flash prediction explanations · SMTP SLA alerts · Docker Compose, 3 services.
ML metrics are **evaluation results**, not operational or business outcomes.

### CUMA — CHRIST University Multilingual AI Assistant (featured, violet accent)

React, Node.js/Express, separate Python AI service, MySQL, Gemini API, PyPDF2, Tesseract OCR.
20 REST endpoints · JWT + RBAC across 3 roles · MySQL schema for users, sessions, courses, OTP workflows · concurrent PDF processing, 1,000-character chunks · ThreadPoolExecutor, 3 workers · exponential backoff for transient Gemini failures.
The old CUMA SRS PowerPoint describes *proposed* features. It is not proof of implementation; use it only as a source of screenshots.

### Additional projects

Education Platform, TheraScape, Operational Analytics Dashboard, Punch It. Their current descriptions are **unverified**. Do not add claims about them without owner confirmation.

## Design constraints

Direction (approved for the redesign branch): typography-led, dark, understated. Warm near-black base, one accent colour (`--signal`), cyan and violet only as small project markers (CampusSync cyan, CUMA violet). Space Grotesk + JetBrains Mono unless the owner approves a change.
Layout: numbered sections, asymmetric two-column layouts, ruled lists instead of repeated cards; projects as case studies (screenshots, spec list from verified facts, architecture diagram, owner-written notes).
Motion: purposeful only (explains structure or confirms an action), transform/opacity/stroke only, no looping or decorative animation, every animation must respect prefers-reduced-motion.
Avoid: gradient text, glow, stat cards, chip walls, fake terminal lines, heavy glassmorphism, gaming aesthetics, generic templates, text walls, stock or fabricated screenshots, text below 13 px, text below 4.5:1 contrast.
Use the tokens in `globals.css`; do not add raw colour values in components.
Architecture diagrams and "what I'd do differently" notes use only facts or wording supplied by the owner; unconfirmed diagrams must not render in production.

## Screenshots and assets

- Authentic screenshots only. Before adding any image, check it for credentials, passwords, emails, phone numbers and other personal data. Report what you find; don't silently include it.
- Supply each image's real width and height. Only the above-the-fold image may use preload/priority.

## Hard restrictions

- Do not add `suppressHydrationWarning` to `<body>`. A past cursor-attribute hydration warning came from a browser extension. The existing one on `<html>` is expected (the head script that gates motion changes its class).
- Do not delete components, assets or dependencies based only on apparent non-use. Report them and wait for approval.
- Do not run `npm audit fix --force`. Dependency upgrades are their own scoped task.
- Do not install, upgrade or remove dependencies unless the task says so.
- Do not modify the CampusSync gallery component behaviour without approval; any shared-component change must be retested on CampusSync.
- Always start local servers with `-H 127.0.0.1` (`next start` / `next dev`) so they are not reachable from the network.
- Redesign work happens on `redesign/*` branches, one commit per phase; shared components, including the CampusSync gallery, change only with approval and a CampusSync retest.
