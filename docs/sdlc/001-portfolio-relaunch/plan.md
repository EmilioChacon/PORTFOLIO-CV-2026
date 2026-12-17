# Portfolio relaunch: implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the outdated emiliochacon.dev with a three-page professional site (`/`, `/csm/`, `/fde/`), built from JSON content and guarded by automated content checks.

**Architecture:** Vite multi-page build with three HTML entry files. Each sets `data-facet` and holds its own static `<head>` and hidden Netlify form. One React app renders the facet's sections in the order that `facets.json` gives. All copy lives in `src/content/*.json`. A dependency-free validator runs before every build and blocks unsafe content.

**Tech Stack:** React 19, Vite 8, Tailwind CSS 4.3 (`@tailwindcss/vite`), lucide-react, `@fontsource-variable/inter`, posthog-js (already installed), Vitest 5 with jsdom and Testing Library, ESLint 10, Netlify (hosting and forms), GitHub Actions.

**Spec:** [`spec.md`](spec.md) (requirements R1–R14, copy in §2). Design tokens: [`../design-system.md`](../design-system.md).

## Global Constraints

- English only, `<html lang="en">`.
- No `tel:`, `mailto:`, `.pdf`, postal address or plain-text email anywhere, including HTML source (R8).
- Every metric in `metrics.json` needs `approved: "YYYY-MM-DD"` (R6). At launch there are two, both approved 2026-12-15: `portfolio-size` and `diagnosis-time`, with the text from spec §2.2.
- Blocked terms, case-insensitive: `vulnerab`, `exploit`, `breach`, `pentest`, `penetration test`, `cve-`, `security incident`, `security issue` (R7). Names in `src/content/blocklist.local.json` (gitignored) are also blocked when that file exists.
- Blocked availability phrases: `open to work`, `available for`, `ready for interviews` (R12).
- Public docs, code comments and commit messages describe the work only: never personal plans, and never confidential employer matters.
- Internal links use a trailing slash: `/`, `/csm/`, `/fde/`.
- Only public links. Mi Diario Financiero links to `https://www.youtube.com/watch?v=AM_FFu9dAJQ`. "This portfolio" and the footer "How this site is built" link go to `https://github.com/EmilioChacon/PORTFOLIO-CV-2026` (made public before the domain cutover).
- No implementation case study (spec §8): no `featuredCase` section, no `kinnovis-implementation` project.
- Keep the existing PostHog init in `src/main.jsx` (env vars `VITE_PUBLIC_POSTHOG_PROJECT_TOKEN`, `VITE_PUBLIC_POSTHOG_HOST`) and add `persistence: "memory"` (cookieless, no consent banner).
- Colors: `terracotta` and `slate` are never text colors under 18px. Use `terracotta-ink` and `ink-muted` instead.
- Copy comes from spec §2, verbatim. Components hold only UI labels.
- Work on branch `feat/portfolio-relaunch`. Never commit to `main`.

## Review Focus

1. **Netlify form detection.** The React form is invisible to Netlify's build bot. Each HTML entry must hold a hidden static `<form name="contact" data-netlify="true" netlify-honeypot="bot-field">` with the same field names as the React form. Test in Task 1.
2. **Pretty URLs.** A link without a trailing slash (`/csm`) causes a redirect, and a typo causes a 404. The validator rejects internal links not in `["/", "/csm/", "/fde/"]` or not starting with `#`. Test in Task 2.
3. **Form failure.** If the POST fails (offline, or a 404 on the dev server), the user must see an error and keep what they typed. Test in Task 3.
4. **Link previews without JavaScript.** LinkedIn's crawler does not run JS. Each HTML entry must contain a static `og:title`, `og:description`, `og:image`, `description` and `canonical`. Test in Task 1.
5. **Narrow screens.** The headline and chips must not overflow at 360px. Check in the browser in Task 6.

---

### Task 0: Commit the SDLC docs

**Files:** `docs/sdlc/design-system.md`, `docs/sdlc/001-portfolio-relaunch/{intent,spec,plan}.md`

- [ ] **Step 1:** `git switch -c feat/portfolio-relaunch` (this keeps the uncommitted working-tree changes).
- [ ] **Step 2:** `git add -- docs/sdlc && git commit -m "docs(sdlc): intent, spec, design system and plan for portfolio relaunch" -- docs/sdlc`

### Task 1: Tooling base and three HTML entries

**Files:**
- Modify: `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/styles/theme.css`, `src/styles/index.css`, `.gitignore`, `eslint.config.js`
- Create: `csm/index.html`, `fde/index.html`, `vitest.config.js`, `src/test/setup.js`, `src/test/entries.test.js`, `public/og/.gitkeep`
- Delete: `src/index.css` (old vanilla CSS), `src/styles/{tailwind,globals,fonts}.css`, `src/data/`

**Interfaces:**
- Produces: `src/main.jsx` renders `<App facet={document.documentElement.dataset.facet} />`.
- Produces: `App({ facet }: { facet: "home" | "csm" | "fde" })`, a placeholder in this task.
- Produces: Tailwind utilities from the tokens in design-system.md (`bg-canvas`, `text-ink`, `text-ink-muted`, `bg-olive`, `text-terracotta-ink`, `rounded-xl`, …).

- [ ] **Step 1: Dependencies.**
  - Add `@tailwindcss/vite@^4.3.5` and `@fontsource-variable/inter@^5.3.2`.
  - Add dev dependencies `vitest@^5.1.2`, `jsdom@^31.3.0`, `@testing-library/react@^16.3.3`, `@testing-library/jest-dom@^8.0.0`.
  - Remove `postcss` and `autoprefixer`. Keep `package-lock.json` tracked (re-add it).
- [ ] **Step 2: Scripts.**
  - `"validate": "node scripts/validate-content.mjs"`
  - `"prebuild": "npm run validate"`
  - `"test": "vitest run"`
  - `"check": "npm run lint && npm run test && npm run build"` (the build runs validate through prebuild)
- [ ] **Step 3: Write the failing test.** In `src/test/entries.test.js` (node environment, reads the files with `fs`), for each of `index.html`, `csm/index.html` and `fde/index.html`, assert:
  - `<html lang="en" data-facet="home|csm|fde">`, matching the file;
  - `<title>` equals `facets.json[facet].meta.title`, and `meta[name=description]` its `meta.description`;
  - it contains `og:title`, `og:description`, `og:image` (`https://emiliochacon.dev/og/<facet>.png`) and `link rel="canonical"` (`https://emiliochacon.dev/`, `…/csm/`, `…/fde/`);
  - it contains a hidden `form[name="contact"][data-netlify="true"][netlify-honeypot="bot-field"]` with inputs `name`, `email`, `company`, `message` and `bot-field`;
  - there are no `tel:`, `mailto:` or `.pdf` strings.

  This test needs `src/content/facets.json`. Create it in this step with only the `meta` blocks from spec §2 (titles: "Emilio De La Peña Chacón · Technical CSM & customer-facing engineer", "Emilio De La Peña Chacón · Technical Customer Success Manager", "Emilio De La Peña Chacón · Forward Deployed Engineer").
- [ ] **Step 4:** `npx vitest run src/test/entries.test.js`. Expected: FAIL (`csm/index.html` missing).
- [ ] **Step 5: Implement.**
  - `vite.config.js`: plugins `react()` and `tailwindcss()`. `build.rollupOptions.input` = `{ main: 'index.html', csm: 'csm/index.html', fde: 'fde/index.html' }`.
  - `vitest.config.js`: `environment: 'jsdom'`, `setupFiles: ['src/test/setup.js']` (imports `@testing-library/jest-dom/vitest`). Use the `// @vitest-environment node` docblock in `entries.test.js` and validator tests.
  - `src/styles/index.css`: `@import "tailwindcss"; @import "@fontsource-variable/inter"; @import "./theme.css";` plus base styles (`body` uses canvas and ink, `:focus-visible` ring in olive, `prefers-reduced-motion`).
  - `src/styles/theme.css`: the `@theme` block from design-system.md, verbatim.
  - `src/main.jsx`: imports `./styles/index.css` only. Keep the PostHog block as it is, plus `persistence: "memory"`. Render `<App facet={document.documentElement.dataset.facet} />`.
  - `.gitignore`: add `src/content/blocklist.local.json` (`.env` is already ignored).
  - `eslint.config.js`: add a node-globals block for `scripts/**` and `*.config.js`, and vitest globals for `**/*.test.{js,jsx}`.
- [ ] **Step 6:** `npx vitest run src/test/entries.test.js`. Expected: PASS.
- [ ] **Step 7:** Temporarily set `"prebuild": ""`, then `npm run build && ls dist/index.html dist/csm/index.html dist/fde/index.html`. Expected: all three exist. Restore prebuild in Task 2.
- [ ] **Step 8:** `git add -A -- . ':!00.SPEC' && git commit -m "build: Tailwind 4 plugin, multi-page entries, Stitch tokens; drop Vite boilerplate"`

### Task 2: Content files and validator

**Files:**
- Create: `src/content/{profile,facets,experience,projects,skills,education,metrics}.json`, `src/content/index.js`
- Create: `scripts/validate-content.mjs`, `scripts/validate-content.test.js`

**Interfaces:**
- Produces `src/content/index.js`:
  - `export const content = { profile, facets, experience, projects, skills, education, metrics }`
  - `export function getFacet(id: "home"|"csm"|"fde"): FacetView`. It returns `facets[id]`, with `projects` resolved from `projectIds`, `skillGroups` resolved to `{label, items}[]`, and `metrics` resolved from `metricIds`.
- Produces `scripts/validate-content.mjs`:
  - `export function validateContent(bundle: {profile, facets, experience, projects, skills, education, metrics}, blockedNames: string[] = []): string[]`. It returns human-readable errors, and an empty array when the content is valid.
  - `export function facetText(bundle, facetId): string`: the lower-cased text of `facets[facetId]` plus its resolved projects, skill groups, `experience`, and `education`.
  - CLI: when run directly, it loads `src/content/*.json` and, if the file exists, `src/content/blocklist.local.json` (`{ "names": [] }`). It prints errors and exits 1 if there are any. Otherwise it prints `content OK` and exits 0. Errors about blocked names never print the name itself (`"blocked name found in experience[0].bullets[2]"`).
- Shapes are exactly as in spec §3. `experience[].bullets` is `string[]`. Optional `experience[].fdeBullets: string[]` replaces `bullets` on `/fde/` (this replaces spec §3's `bullets{csm,fde}`, which is simpler).

- [ ] **Step 1: Write failing tests** in `scripts/validate-content.test.js`, against a minimal valid fixture built in the test file (`validFixture()`):
  - `validFixture()` → `validateContent` returns `[]`.
  - metric without `approved` → an error that contains `metric` and its id;
  - metric with `approved: "soon"` → an error;
  - `"Fixed a vulnerability"` in any nested string → an error that contains `vulnerab`;
  - `blockedNames: ["Acme Storage"]` and `"acme storage"` in a bullet → an error that does **not** contain `acme`;
  - `"mailto:x@y.z"`, `"tel:+34"` or `"cv.pdf"` in any string → an error;
  - `"Open to work"` → an error;
  - `"X% faster"` or `"TODO"` → an error;
  - `projectIds: ["nope"]` → an error that contains `nope`;
  - a link value `"/csm"` (no trailing slash) → an error; `"/csm/"` and `"#contact"` → no error;
  - CSM facet text without `"onboarding"` → an error that contains `csm` and `onboarding`;
  - the real content (`import` the JSONs) → `[]`.
- [ ] **Step 2:** `npx vitest run scripts/validate-content.test.js`. Expected: FAIL (module missing).
- [ ] **Step 3: Implement `validateContent` and `facetText`.**
  - Walk every string recursively for the term, phrase, placeholder (`/\bX%|\bTODO\b|\bTBD\b|lorem/i`) and link checks.
  - Treat a string as an internal link if it starts with `/`.
  - Keywords per facet, exactly as in spec §6:
    - `csm`: `["technical customer success manager","onboarding","implementation","api"]`
    - `fde`: `["integration","rest","webhook","typescript","ai"]`
- [ ] **Step 4: Write the real content** with the copy from spec §2:
  - `metrics.json` has `portfolio-size` and `diagnosis-time`, both `approved: "2026-12-15"`, with the text from spec §2.2. `facets.csm.metricIds` is `["portfolio-size"]`. The Kypiq role's bullet uses the `diagnosis-time` text;
  - `projects.json` has `mi-diario-financiero` (link `https://www.youtube.com/watch?v=AM_FFu9dAJQ`, label "Watch the demo"), `airportops` (link `https://github.com/EmilioChacon/AirportOps`), and `this-portfolio` (link `https://github.com/EmilioChacon/PORTFOLIO-CV-2026`, label "Source and SDLC docs");
  - `profile.json` has `photo` absent and `now: { role: "IT Customer Success Manager", company: "Kinnovis", since: "Nov 2026" }`.
- [ ] **Step 5:** `npx vitest run scripts/validate-content.test.js && npm run validate`. Expected: PASS and `content OK`.
- [ ] **Step 6:** Restore `"prebuild": "npm run validate"`. Commit: `git add src/content scripts package.json && git commit -m "feat(content): JSON content model and pre-build content validator"`.

### Task 3: Shared UI and contact form

**Files:**
- Create: `src/components/ui.jsx` (`Chip`, `ButtonLink`, `Section`, `Eyebrow`)
- Create: `src/components/{Header,Footer,Hero,NowCard,Contact}.jsx`
- Test: `src/components/Hero.test.jsx`, `src/components/Contact.test.jsx`

**Interfaces:**
- Consumes: `getFacet(id)` and `content.profile` from Task 2.
- Produces:
  - `Section({ id, eyebrow?, title?, children })`
  - `Chip({ children, tone?: "olive"|"terracotta"|"neutral" })`
  - `ButtonLink({ href, variant?: "primary"|"secondary", external?, children })`. With `external`, it sets `target="_blank" rel="noopener noreferrer"`.
  - `Header({ facet })`: the name links to `/`; on `csm` and `fde` it shows the switcher, with links to `/csm/` and `/fde/` and `aria-current="page"` on the current one.
  - `Hero({ view })`, where `view = getFacet(id)`. It renders `NowCard` when `content.profile.photo` is falsy; otherwise an `<img>` with `alt="Emilio De La Peña Chacón"`.
  - `Contact()`
  - `Footer()`
- `Contact` posts `application/x-www-form-urlencoded` to `"/"`, with `form-name=contact` and the fields `name`, `email`, `company`, `message` and `bot-field`.
  - States: `idle`, `sending`, `sent` and `error`.
  - On `sent` it shows "Thanks — your message is on its way." and resets the form.
  - On `error` it shows "Something went wrong. Please try again or reach me on LinkedIn." and keeps the field values.

- [ ] **Step 1: Write failing tests.**
  - `Hero.test.jsx`: with `getFacet("csm")`, the text "IT Customer Success Manager" (Now card) is visible, and `queryByRole("img")` is null.
  - `Contact.test.jsx`:
    1. A successful mocked `fetch` (`{ ok: true }`) → after submit, the thanks text is visible, and `fetch` was called with a body that contains `form-name=contact`.
    2. A mocked `fetch` that rejects → the error text is visible, and the message textarea still holds the typed value.
    3. `container.querySelector('a[href^="mailto:"], a[href^="tel:"]')` is null.
- [ ] **Step 2:** `npx vitest run src/components`. Expected: FAIL.
- [ ] **Step 3:** Implement the components with the classes from design-system.md, using the structure of `../00_portfolio/PORTFOLIO-ASTRO/src/components/{Hero,Contact,Header,Footer}.astro`:
  - remove every Material Symbols icon and use lucide-react instead (`MapPin`, `ArrowRight`, `Send`, `Linkedin`, `Github`);
  - drop the CV button and the "Status" box.
- [ ] **Step 4:** `npx vitest run src/components`. Expected: PASS.
- [ ] **Step 5:** `git add src/components && git commit -m "feat(ui): header, hero with Now card, contact form with Netlify AJAX submit"`

### Task 4: Page sections and facet composition

**Files:**
- Create: `src/components/{FacetDoors,NowBefore,Pillars,ProjectIndex,Experience,SkillsEducation}.jsx`
- Modify: `src/App.jsx`
- Test: `src/App.test.jsx`

**Interfaces:**
- Consumes: Task 2 (`getFacet`, `content`) and Task 3 (UI components).
- Produces: `App({ facet })` renders `Header`, then `Hero`, then each entry of `view.sections` mapped through `SECTIONS = { doors: FacetDoors, nowBefore: NowBefore, pillars: Pillars, projects: ProjectIndex, experience: Experience, skillsEducation: SkillsEducation, contact: Contact }`, then `Footer`.
- `sections` per facet in `facets.json`:
  - `home`: `["doors","nowBefore","contact"]`
  - `csm`: `["pillars","experience","skillsEducation","contact"]`
  - `fde`: `["pillars","projects","experience","skillsEducation","contact"]`
- `Experience({ facet })` uses `fdeBullets` when `facet === "fde"` and it exists.
- `ProjectIndex` renders a link only when `project.link` is set (R13).

- [ ] **Step 1: Write the failing test** `src/App.test.jsx`, parametrized over `home`, `csm` and `fde`:
  - exactly one `h1`, whose text equals `facets[facet].headline`;
  - no `a[href$=".pdf"]`, no `mailto:` and no `tel:`;
  - section ids appear in the `sections` order (compare `[...container.querySelectorAll("main > section")].map(s => s.id)`, minus the hero);
  - `home`: links to `/csm/` and `/fde/` exist;
  - `fde`: the "AirportOps" link points to `https://github.com/EmilioChacon/AirportOps`, the "Mi Diario Financiero" link points to `https://www.youtube.com/watch?v=AM_FFu9dAJQ`, and the "This portfolio" link points to `https://github.com/EmilioChacon/PORTFOLIO-CV-2026`.
- [ ] **Step 2:** `npx vitest run src/App.test.jsx`. Expected: FAIL.
- [ ] **Step 3:** Implement the sections. Port the layouts from the matching Astro components (`Pillars`, `MoreProjects` → `ProjectIndex`, `Experience`, `SkillsEducation`). Every string comes from content.
- [ ] **Step 4:** `npx vitest run`. Expected: all tests PASS.
- [ ] **Step 5:** `git add src && git commit -m "feat(pages): home doors, CSM and FDE track pages composed from content"`

### Task 5: Project knowledge, OG images, CI and hosting config

**Files:**
- Create: `CLAUDE.md`, `.claude/skills/update-portfolio/SKILL.md`, `.github/workflows/check.yml`, `netlify.toml`, `public/og/{home,csm,fde}.png`
- Modify: `README.md`

- [ ] **Step 1: `CLAUDE.md`** (under one page):
  - commands (`npm run dev | check | validate`);
  - where content lives;
  - "copy only in `src/content`";
  - the confidentiality rule, worded generically: "Never add a work figure without Emilio's explicit approval, and never publish confidential employer information. Public docs, comments and commit messages describe the work, not personal plans.";
  - "Things Claude gets wrong": trailing slashes; mirroring the static form fields; the AA color rule.
- [ ] **Step 2: `.claude/skills/update-portfolio/SKILL.md`.** Frontmatter `name: update-portfolio`; description: "Use when Emilio asks to change portfolio content: experience, projects, skills, certifications, photo or copy". Steps:
  1. Edit only `src/content/*.json` (and `public/` for images).
  2. Ask Emilio before adding any work metric; set `approved` only after he says yes.
  3. Keep track keywords.
  4. `npm run check`.
  5. Commit on a branch, open a PR, and check the Netlify deploy preview.
- [ ] **Step 3: `netlify.toml`.**
  - `[build] command = "npm run build"`, `publish = "dist"`, `[build.environment] NODE_VERSION = "22"`.
  - Headers: `X-Content-Type-Options = "nosniff"`, `Referrer-Policy = "strict-origin-when-cross-origin"`.
  - Redirects from old URLs, so existing links keep working: `/diariofinanciero` and `/diariofinanciero.html` → `https://www.youtube.com/watch?v=AM_FFu9dAJQ` (301; a LinkedIn post links there); `/gracias.html` → `/` (301).
  - PostHog env vars are set in the Netlify UI, not in this file.
- [ ] **Step 4: `.github/workflows/check.yml`.** Runs on `pull_request` and `push` to `main`, with `actions/setup-node` (node 22, npm cache), `npm ci` and `npm run check`.
- [ ] **Step 5: OG images.** Three 1200×630 PNGs, text only: name, page title, a canvas background and an olive rule. Render an SVG with `rsvg-convert` or `magick` (whichever is installed). Expected: `file public/og/*.png` reports `1200 x 630`.
- [ ] **Step 6: `README.md`.** What the site is, the commands, and links to `docs/sdlc/` and `CLAUDE.md`.
- [ ] **Step 7:** `npm run check`. Expected: lint clean, all tests pass, `content OK`, build OK. Commit: `git add CLAUDE.md .claude/skills .github netlify.toml public/og README.md && git commit -m "chore: CLAUDE.md, update-portfolio skill, CI, Netlify config, OG images"`.

### Task 6: Verification in the browser

- [ ] **Step 1:** `npm run build && npm run preview`. Open `/`, `/csm/` and `/fde/` in the built-in browser at 1440px and at 360px wide.
  - No console errors.
  - No horizontal scroll at 360px.
  - The track switcher works.
  - Keyboard Tab reaches every link and field, with a visible focus ring.
- [ ] **Step 2:** Negative check. Add `{"id":"t","text":"Fixed a vulnerability"}` to `metrics.json`, then `npm run build`. Expected: exit 1 with two errors (missing `approved` and blocked term). Revert.
- [ ] **Step 3:** Screenshots of the three pages for Emilio's review. Contact form submission is verified on the Netlify deploy preview (Deploy phase), not locally.
