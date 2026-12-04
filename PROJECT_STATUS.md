# PROJECT_STATUS.md

Evolving project state. Update at the end of every accepted task.
Last updated: 2026-12-04

## Current phase

**Pre-deployment stabilisation.** Accepted work is committed locally but not deployed. The live site still shows the pre-Phase-1 version, including claims that were deliberately removed.

Branch: `chore/consolidate-phases-1-5a` (not pushed). `main` = `origin/main` = `8275385`.

## Completed

| Phase | Summary | Verification | Commit |
|---|---|---|---|
| 1 | Content integrity: headline, Ethara wording, project descriptions, unsupported claims removed | lint, build, diff check | 1a7e4cb (consolidated) |
| 2 | SEO: canonical, Open Graph, Twitter, generated OG image | lint, build, diff check; social previews not verified | 1a7e4cb |
| 3 | Information architecture: section order, nav, Education added, Journey/Achievements removed | lint, build, anchor check | 1a7e4cb |
| 4 | Visual refinement | lint, build; some viewport checks source-level only | 1a7e4cb |
| 4.1 | MCA-only education; removed 24-hour response promise | lint, build | 1a7e4cb |
| 5A | CampusSync reusable gallery | lint, build; owner manual desktop + mobile test | 1a7e4cb (screen 01 excluded) |
| Recon | Read-only repository reconnaissance | lint, build, headless browser at 1440/1366/768/390 | — |
| Gallery cleanup | Removed sign-in screen 01 and the duplicate "Dashboard variation" from the gallery; removed unreferenced screens 05 and 06 | lint, build, headless browser at 1440/768/390 | 1427ce2 |
| Hero headline | Replaced the invisible rotating title with the static approved headline (decorative `|` separators `aria-hidden`); removed the duplicate smaller copy below the buttons | lint, build, headless Chrome at 1440/768/390/320 (wrapping, overflow, console, headings, accessibility tree, copied text) | this commit |

Phases 1–5A were never committed individually, so per-phase diffs can't be reconstructed.

## Pending (in order)

1. **Content fixes** (blocked on owner decisions below), including two new items:
   - Hero intro paragraph repeats "Software Engineer", which the headline now also starts with (the About heading does too). Reword the intro; wording needs owner approval.
   - OG image text (`app/opengraph-image.tsx`) reads "Python Backend | Full-Stack Development | AI-Integrated Applications", which differs from the approved headline ("Python Backend & Full-Stack Development"). Align it.
2. **Next.js patch upgrade** (16.2.5 → 16.4.x): 3 critical / 14 high audit findings. Upgrade separately; never `audit fix --force`. ← *next*
3. **README rewrite:** remove unverified claims (lines 3, 15, 37, 39), the old screenshot and inaccurate tech notes.
4. **Deploy** with approval; verify the live site and social image.
5. **Phase 5B — CUMA gallery:** blocked until 4 authentic images are extracted from the CUMA SRS presentation (kept outside the repo) into `public/projects/cuma/`.
6. **Accessibility and performance:** reduced motion (Framer, GSAP, loader, avatar; inverted glow behaviour), mobile menu (`aria-expanded`, Escape, nav label), contrast (footer 30% white, resume label 40% white), 1.2 s loader overlay, gallery preload/height jump/invalid figure HTML, featured-card hover.
7. **Cleanup (approval required):** unused hero-orb / theme-toggle / command-terminal / rotating-title components, `heroTitles` data and three.js packages; unused starter SVGs; extraneous packages; light-theme variables.
8. Later: robots/sitemap, mobile gallery readability (full-size view), CampusSync prediction result screenshot.

## Open owner decisions

- Are the admin credentials shown in screen 01 valid on any reachable CampusSync deployment or public seed? If so, rotate them.
- Restore React to CampusSync? (recommended: yes)
- CUMA: full name, "multilingual AI assistant", PyPDF2, Tesseract OCR (recommended: add all)
- Skills list scope: TypeScript, Next.js, scikit-learn (recommended); Java, Flask, Alembic (owner's call)
- Real project dates (currently "2024-25")
- Availability: internships → full-time roles?
- Education label: "Graduated 2026" vs "2024–2026"
- Phone number in public resume.pdf
- Resume says SOPs were "Developed… for distributed teams"; verified wording is "contributed to". Fix the resume.
- Verify the four additional-project descriptions.
- Delete the gitignored `.github/copilot-instructions.md`?

## Decisions

- 2026-12-01: Accepted work committed as one consolidated commit; one commit per task from now on.
- 2026-12-01: Sign-in screenshot excluded from Git and to be removed from the gallery (shows credentials, little engineering signal).
- 2026-12-01: Deployment comes before CUMA gallery; CUMA isn't on the critical path.
- 2026-12-01: `CLAUDE.md` and `PROJECT_STATUS.md` tracked in Git.
- Dec 2026: Codex checkpoint ref removed. Unreferenced objects, including the sign-in screenshot, remain in `.git` until a separate, approved prune.

## Known issues

- Reduced motion unhandled; glow animation inverted under reduced motion (verified in browser).
- Gallery frame height jumps between images (575–621 px desktop, 188–237 px mobile).
- `npm audit`: 26 vulnerable packages incl. Next.js (critical). Applicability not assessed.
- LinkedIn and LeetCode links not machine-checkable; check manually.
- Historical hydration warning: extension-caused; don't suppress.

## Verification history

- 2026-12-01 recon: lint ✅, build ✅, no tracked-file changes ✅, headless browser 1440/1366/768/390 (no overflow; title bug found), no console errors. Not covered: real devices, touch, screen readers, full keyboard, Lighthouse.
- 2026-12-01 commit 1a7e4cb: file hashes unchanged; lint/build not rerun (contents identical to passing state).
- 2026-12-01 gallery cleanup: lint ✅, build ✅, headless Chrome at 1440/768/390: 4 gallery images, all thumbnails and arrows work, no broken images, no console errors.
- 2026-12-04 hero headline: lint ✅, build ✅, headless Chrome at 1440/768/390/320: wrapping as designed, no horizontal overflow, one `h1` and no new headings, separators absent from the accessibility tree, no non-breaking spaces in copied text. A pre-existing gallery image preload console warning appears at 768/390/320. Not covered: real devices, screen-reader output, Lighthouse.
