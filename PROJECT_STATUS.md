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
| Hero headline | Replaced the invisible rotating title with the static approved headline (decorative `|` separators `aria-hidden`); removed the duplicate smaller copy below the buttons | lint, build, headless Chrome at 1440/768/390/320 (wrapping, overflow, console, headings, accessibility tree, copied text) | 4b9df7e |
| Next.js patch upgrade | `next` and `eslint-config-next` 16.2.5 → 16.4.6 (exact pins kept). Lockfile: `sharp` 0.34.5 → 0.35.6, `postcss` 8.5.14 → 8.5.23, plus `@next/*`, `@swc/helpers`, `nanoid`, `@emnapi/runtime`, `semver`. No other dependency changed. | lint, build (same 3 routes), headless Chrome at 1440/390 (home, hero, gallery with 4 thumbnails and arrows, `/opengraph-image` 200 PNG 1200×630), `npm audit --omit=dev` before/after | 7fb0f9c |
| CLAUDE.md update | Stack line updated to Next.js 16.4.6; added the rule to start local servers with `-H 127.0.0.1` | docs-only; diff reviewed; lint/build not run | 1db12c2 |
| README rewrite + screenshot removal | Replaced the README with a verified description (what the site is, stack without versions, structure, where content lives, running locally, no automated tests, Vercel hosting). Removed unverified claims, badges, diagram, future ideas and the stale screenshot; deleted `public/screenshot.png` | docs-only; lint/build not run. Checked: no relative links or images, code fences balanced, every named path exists, no `screenshot.png` reference remains | 616ae4e |
| Content fixes | Education card shows "CHRIST University 2024–2026" under the MCA heading (the old graduation wording is gone); CampusSync: React restored in description, highlight and stack; CUMA: full name, multilingual AI assistant, PyPDF2 and Tesseract OCR, "concurrent PDF processing", MySQL schema wording; skills replaced with the owner's master-resume list (6 groups, 42 items, same icons and order); project dates omitted; availability reads "Open to software engineering roles" (hero pill and contact), contact card says "Reach me by email or through the links below."; hero headline separators now copy as "Software Engineer \| Python Backend …" | lint, build, headless Chrome at 1440/768/390 (and 320): no overflow, no clipped chips, no console errors, CampusSync gallery works; repo search for the old strings | 8cf7c90 |
| Resume PDF updated: SOP wording and CUMA bullet | New `public/resume.pdf` from the owner's LaTeX source. The Ethara bullet now reads "Contributed to SOPs and quality benchmarks … helping define expected model behavior and scoring criteria to support consistent assessments." and the CUMA bullet says "PDF processing" instead of translation. The owner deliberately kept the CUMA version numbers (React 19, Gemini 1.5 Pro, MySQL 8.0) and the broader skills list in the PDF; the website shows no versions. Phone number, email and links unchanged. | PDF text extraction: Ethara and CUMA wording matches, the old phrases are absent, header says "Software Engineer", 1 page, email and all 6 links present | 0e51886 |
| Cosmetic fixes | Hero availability pill now fits one line at every width: responsive classes only (10px text and 0.15em tracking below 380 px, 12px text with 0.15em tracking from 380 to 639 px, unchanged from 640 px up); same wording. Skills cards in a row now share one height: `className="h-full"` on the skills `HoverCard` (the inner card already had `h-full`, its wrapper had no height). | lint, build, headless Chrome at 1440/768/640/390/375/320: pill on one line, desktop pill unchanged (12px, 4.8px tracking), equal card heights per row at 1440/768/640, no overflow, no clipped chips, no console errors; before/after skills screenshots at 1440/768/390 | 49e3f26 |
| Trim white borders from CampusSync screenshots | Screen 02: 10 px top and 11 px left border removed (1372×669 → 1361×659). Screen 07: 1 px top border removed (1390×677 → 1390×676). Screens 03 and 04 had no full-line border and are unchanged; 03 keeps a tiny (about 20 px) white corner where the original window was rounded, which cannot be trimmed without cutting app background. Originals backed up outside the repo. Image dimensions in `projects.tsx` updated; all four match the files. | Trimmed pixels identical to the original crop (0 differing values); no light pixels on the new edges; lint, build; headless Chrome at 1440/390 on `127.0.0.1`: 4 thumbnails and arrows work, no broken images, no console or HTTP errors, frame heights within 1–3 px of before | this commit |

Phases 1–5A were never committed individually, so per-phase diffs can't be reconstructed.

## Pending (in order)

1. **Verify additional-project descriptions** (Education Platform, TheraScape, Operational Analytics Dashboard, Punch It). Owner confirms; no changes until then. ← *next*
2. **Remaining content fixes** (wording needs owner approval):
   - Hero intro paragraph repeats "Software Engineer", which the headline now also starts with (the About heading does too). Reword the intro.
   - OG image text (`app/opengraph-image.tsx`) reads "Python Backend | Full-Stack Development | AI-Integrated Applications", which differs from the approved headline ("Python Backend & Full-Stack Development"). Align it.
3. **Deploy** with approval; verify the live site and social image. The Vercel production branch is `main` (verified by owner, 2026-12-04), so merging or pushing to `main` deploys. The removed `public/screenshot.png` stays online at `/screenshot.png` until this deploy.
4. **Retake CampusSync screenshots from the running app:** clean full-window captures without white borders or rounded window corners, ideally including a prediction-result screen. Use new file names, because replacing an image under the same name can leave stale optimised copies in a local `.next/cache/images` (see Known issues).
5. **Add a fresh screenshot to the README** after the content fixes and the deploy.
6. **Phase 5B — CUMA gallery:** blocked until 4 authentic images are extracted from the CUMA SRS presentation (kept outside the repo) into `public/projects/cuma/`.
7. **Accessibility and performance:** reduced motion (Framer, GSAP, loader, avatar; inverted glow behaviour), mobile menu (`aria-expanded`, Escape, nav label), contrast (footer 30% white, resume label 40% white), 1.2 s loader overlay, gallery preload/height jump/invalid figure HTML, featured-card hover.
8. **Cleanup (approval required):** unused hero-orb / theme-toggle / command-terminal / rotating-title components, `heroTitles` data and three.js packages; unused starter SVGs; extraneous packages; light-theme variables. Also the remaining `npm audit` findings (see Known issues): evaluate moving `shadcn` to `devDependencies`, removing the unused three.js packages, and a non-breaking `npm audit fix`.
9. Later: robots/sitemap, mobile gallery readability (full-size view), CampusSync prediction result screenshot, Node upgrade to ≥ 22.13.

## Open owner decisions

- Delete the gitignored `.github/copilot-instructions.md`?

## Decisions

- 2026-12-01: Accepted work committed as one consolidated commit; one commit per task from now on.
- 2026-12-01: Sign-in screenshot excluded from Git and to be removed from the gallery (shows credentials, little engineering signal).
- 2026-12-01: Deployment comes before CUMA gallery; CUMA isn't on the critical path.
- 2026-12-01: `CLAUDE.md` and `PROJECT_STATUS.md` tracked in Git.
- 2026-12-04: Upgraded to Next.js 16.4.6 (the `lts-active` 16.4 line), not the latest 16.5.0 (published 2026-12-02, new minor). 16.4.6 pins `sharp` ^0.35.5 and `postcss` 8.5.23 and clears every Next advisory in the audit data. Revisit 16.5.0 later.
- 2026-12-04 (owner): The phone number stays in the public `resume.pdf`. Project dates are omitted from the site. The education line carries no graduation wording. Availability wording is "Open to software engineering roles".
- 2026-12-04 (owner): The Vercel production branch is `main`, verified in the Vercel dashboard.
- 2026-12-04 (owner): `resume.pdf` keeps the CUMA version numbers (React 19, Gemini 1.5 Pro, MySQL 8.0) and the broader skills list. The website intentionally shows no version numbers, so the two differ on purpose.
- Dec 2026: Codex checkpoint ref removed. Unreferenced objects, including the sign-in screenshot, remain in `.git` until a separate, approved prune.
- 2026-12-05 (owner): The CampusSync sign-in credentials shown in the removed screenshot were demo data, and the project is not deployed. No rotation needed.

## Known issues

- Reduced motion unhandled; glow animation inverted under reduced motion (verified in browser).
- Replacing an image under the same file name can leave stale optimised copies in the local `.next/cache/images` (4-hour lifetime, not re-validated). `next start` then serves the old picture; clearing that generated folder fixes it. Seen after the border trim. Whether Vercel behaves the same on a redeploy was not verified (production has never served these files, so none are cached there today).
- Gallery frame height jumps between images (575–621 px desktop, 188–237 px mobile).
- `npm audit --omit=dev` after the Next.js upgrade: 22 flagged packages (2 critical, 11 high, 8 moderate, 1 low); before: 26 (3 / 14 / 8 / 1). `next`, `sharp`, `postcss` and `nanoid` are no longer flagged. Remaining, by origin (inferred from the dependency tree): 19 via `shadcn` (CLI tooling; the site only imports `shadcn/tailwind.css`), 2 via `@react-three/drei` (`cross-spawn`, `fflate`; only the unused hero-orb imports it), 2 via `next` (`baseline-browser-mapping`, `source-map-js`; npm reports a non-breaking `npm audit fix`, not applied). The two critical ones are `cross-spawn` and `proxy-addr`. Applicability not assessed; not fixed in this task.
- Node 22.11.0 is below the 22.13 that six installed packages require (`@inquirer/*` via `shadcn`, one dev-only `eslint-visitor-keys`). `npm install` prints `EBADENGINE` warnings. Pre-existing.
- `public/screenshot.png` is deleted from the repo but still served live at `/screenshot.png` (old site, claims since removed) until the next deploy.
- Build under Node 22.11.0 prints `ExperimentalWarning: Importing JSON modules` during static page generation. New with 16.4.6; cosmetic (build exits 0); source file not identified.
- LinkedIn and LeetCode links not machine-checkable; check manually.
- Historical hydration warning: extension-caused; don't suppress.

## Verification history

- 2026-12-01 recon: lint ✅, build ✅, no tracked-file changes ✅, headless browser 1440/1366/768/390 (no overflow; title bug found), no console errors. Not covered: real devices, touch, screen readers, full keyboard, Lighthouse.
- 2026-12-01 commit 1a7e4cb: file hashes unchanged; lint/build not rerun (contents identical to passing state).
- 2026-12-01 gallery cleanup: lint ✅, build ✅, headless Chrome at 1440/768/390: 4 gallery images, all thumbnails and arrows work, no broken images, no console errors.
- 2026-12-04 hero headline: lint ✅, build ✅, headless Chrome at 1440/768/390/320: wrapping as designed, no horizontal overflow, one `h1` and no new headings, separators absent from the accessibility tree, no non-breaking spaces in copied text. A pre-existing gallery image preload console warning appears at 768/390/320. Not covered: real devices, screen-reader output, Lighthouse.
- 2026-12-04 Next.js 16.4.6 upgrade: lint ✅, build ✅ (routes `/`, `/_not-found`, `/opengraph-image`, all static, unchanged), headless Chrome at 1440/390 on `next start` bound to 127.0.0.1: hero headline intact, gallery has 4 thumbnails and working arrows, no broken images, no HTTP errors, no console errors (the known gallery image preload warning still appears in the hero check at 390 px, as before the upgrade), `/opengraph-image` returns 200 `image/png` 1200×630. `npm audit --omit=dev`: 26 → 22. Not covered: real devices, a Vercel preview deployment, Lighthouse.
- 2026-12-04 README rewrite and screenshot removal: docs-only change, so lint and build were not run. Checked by script and search: README has no relative links or images, code fences are balanced, every file path and npm script it names exists, no reference to `screenshot.png` remains. Not checked: how GitHub renders the README.
- 2026-12-04 content fixes: lint ✅, build ✅ (same 3 static routes), headless Chrome on `next start -H 127.0.0.1` at 1440/768/390/320: no horizontal overflow, no clipped skill chips, no card overlap, no console or HTTP errors, empty education description leaves no empty element, hero headline copies exactly as "Software Engineer | Python Backend & Full-Stack Development | AI-Integrated Applications" with no non-breaking spaces, CampusSync gallery has 4 thumbnails and working arrows. A repo-wide text search for the four removed phrases (old graduation, project-date, hero-pill and availability wording) found no occurrences. Not covered: real devices, screen readers, Lighthouse.
- 2026-12-04 resume PDF check (text extraction and link annotations): Ethara and CUMA wording as intended, old phrases absent, header "Software Engineer", 1 page, email and 6 links present. Not covered: visual review beyond the rendered page, accessibility of the PDF.
- 2026-12-05 cosmetic fixes: lint ✅, build ✅, headless Chrome on `next start -H 127.0.0.1` at 1440/768/640/390/375/320: hero pill on one line at all widths (10px text below 380 px, unchanged 12px/4.8px tracking from 640 px), skills cards equal height within each row at 1440/768/640, no horizontal overflow, no clipped chips or card overlap, no console or HTTP errors, hero headline copy still exact, CampusSync gallery intact. Not covered: real devices, screen readers, Lighthouse.
