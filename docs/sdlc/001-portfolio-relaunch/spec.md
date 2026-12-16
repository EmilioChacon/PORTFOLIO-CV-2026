# Spec 001 · Relaunch emiliochacon.dev around two areas of expertise

From: [`intent.md`](intent.md) · Design system: [`../design-system.md`](../design-system.md)
Author: Claude, reviewed by Emilio · Status: **approved** · 2026-12-15

> **Partly replaced by [Spec 002](../002-design-revision/spec.md)** (pages, header, hero and
> experience). See its §1.2 for the requirements that changed.

## 1. Requirements

| ID | Requirement |
|---|---|
| R1 | Three static pages: `/` (home), `/csm/` (Technical CSM) and `/fde/` (Forward Deployed Engineer). Each page has its own `<title>`, meta description, canonical URL and Open Graph tags, so a LinkedIn link preview shows the right track. |
| R2 | All copy lives in `src/content/*.json`. Components hold no hard-coded copy except UI labels such as "Send". |
| R3 | `/csm/` uses the LinkedIn title "Technical Customer Success Manager" as its eyebrow and page title. |
| R4 | `/fde/` makes no claim Emilio cannot back with an example in an interview. In particular, no "production" claim without a named example. |
| R5 | Contact uses a Netlify Forms form (name, email, company optional, message, honeypot) plus links to LinkedIn and GitHub. The form submits without leaving the page and shows a confirmation. |
| R6 | A work metric is shown only if its entry in `metrics.json` carries an `approved` date. Unapproved metrics fail the build. |
| R7 | The build fails if content contains security-incident vocabulary (see §6) or any name from the local, uncommitted blocklist. |
| R8 | No downloadable CV, phone number, postal address or plain-text email anywhere on the site, including the HTML source. |
| R9 | Responsive from 360px to wide desktop. Text contrast meets WCAG AA. Navigation works by keyboard. |
| R10 | `profile.json` has an optional `photo`. Without it, the hero shows the "Now" card; with it, the photo card from the Stitch design. |
| R11 | Each track page links to the other track and back to home. |
| R12 | No availability or status announcements ("open to work", "available for", "ready for interviews"). The copy describes skills and experience. |
| R13 | Project links go only to public resources. A project without a public link shows no link, never a broken or 404 link. |
| R14 | `npm run check` (lint, content validation, tests and build) passes in CI on every pull request before merge. |

## 2. Pages

### 2.1 Home `/`

Goal: send the visitor to the right area in one click and make the bridge clear.

1. **Header:** name (links to `/`), nav "Tracks · Contact".
2. **Hero:**
   - location chip "Madrid, Spain · Remote (EMEA)";
   - headline *"I speak engineering and business."*;
   - lead *"I'm Emilio. I take B2B SaaS customers from signed contract to a product their team actually uses, and when something breaks, I read the logs and the code myself. Today I'm an IT Customer Success Manager at Kinnovis; before that I was a full-stack developer on the same product."*;
   - Now card.
3. **Two track doors** (cards, the main action on the page):
   - **Track 01 · Technical Customer Success Manager:** *"Onboarding, implementations and hands-on troubleshooting for B2B SaaS customers."* Chips: Onboarding & go-live · APIs & integrations · Process improvement. Button: "See the CSM profile →" (`/csm/`).
   - **Track 02 · Forward Deployed Engineer:** *"Customer-facing engineering: integrations, APIs and AI workflows, built next to the customer."* Chips: REST & webhooks · Node.js / TypeScript · AI workflows. Button: "See the FDE profile →" (`/fde/`).
4. **Now / Before strip:**
   - *Now:* IT Customer Success Manager at Kinnovis (SaaS + IoT access control).
   - *Before:* full-stack developer (Kypiq) · Junior developer & Scrum Master (Alicante Futura) · airport passenger services · own nutrition practice.
5. **Contact** (shared, §2.4). **Footer** (shared).

### 2.2 Technical CSM `/csm/`

Order: Hero → What I bring → Experience → Skills & education → Contact.

- **Hero:**
  - eyebrow "Technical Customer Success Manager";
  - headline *"From signed contract to a product your customer's team actually uses."*;
  - lead *"I'm a Customer Success Manager who understands what's under the hood and speaks the language of customers, product and engineering. At Kinnovis I own customer success for Kypiq, Kinnovis Manager and Kinnovis Access, SaaS and IoT access control for self-storage operators, from kickoff to go-live and beyond. Before that I was a full-stack developer on Kypiq, so I know it from the inside."*;
  - chips: Customer onboarding · Implementation & go-live · Data migration · REST APIs & webhooks · SQL · AI workflows;
  - buttons "Get in touch" and "LinkedIn profile";
  - Now card.
  - Approved metric under the lead (`metrics.json` → `portfolio-size`): *"+15 operators and +20 sites across Spain, Portugal, Italy and Argentina."*
- **What I bring** (4 pillars, wording from LinkedIn "About"):
  1. *Implementation & onboarding:* "I take B2B customers from kickoff to go-live, including migrations from legacy systems and training for their teams, in English or Spanish."
  2. *Technical troubleshooting:* "I dig into APIs, integrations and data flows myself before escalating, and use AI to diagnose faster."
  3. *Process improvement:* "When a problem keeps coming back, I document it, fix it for the next customer and make sure Product hears about it."
  4. *Bridge between teams:* "I talk to developers as a developer (Node.js, TypeScript, Stripe, webhooks, SQL), to Product about what customers need, and to CEOs and heads of operations in terms of adoption and value."
- **Experience** (LinkedIn English text, newest first):
  - Kinnovis: IT Customer Success Manager (Nov 2026 – present) and Full Stack Developer & Technical Solutions, Kypiq (Jul – Oct 2026), remote;
  - Alicante Futura: Junior Software Developer & Scrum Master (Mar – Jun 2026, internship);
  - Azul Handling: Passenger Service Agent (Jun 2024 – Mar 2026);
  - emiliochacon.com: Dietitian-Nutritionist (May 2023 – May 2024).
  - The Kypiq role keeps the approved metric (`metrics.json` → `diagnosis-time`): *"Cut incident diagnosis from hours to minutes by tracing logs, requests and data flows with AI tooling (Claude Code)."* Its last bullet reads *"Turned recurring support issues into reusable fixes: clearer error messages and setup templates."*
- **Skills, CSM order:**
  - Customer success: onboarding, implementation & go-live, data migration, account management, stakeholder management, process improvement.
  - Technical: REST APIs, webhooks, SQL, Stripe, Node.js, TypeScript.
  - AI workflows: Claude Code, AI-assisted troubleshooting and documentation.
  - Ways of working: Scrum, documentation, Notion.
- **Education & certifications** (shared, §2.4).

### 2.3 Forward Deployed Engineer `/fde/`

Order: Hero → What I bring → Projects → Experience → Skills & education → Contact.

- **Hero:**
  - eyebrow "Forward Deployed Engineering";
  - headline *"I build and debug integrations next to the customer."*;
  - lead *"I started as a full-stack developer on Kypiq (Node.js, TypeScript, Stripe and e-invoicing integrations) and now run SaaS and IoT implementations as a Technical CSM. That mix is the work I want to keep doing: understand the customer's problem, then build and debug the integration that solves it."*;
  - chips: Node.js · TypeScript · REST & webhooks · Stripe · PostgreSQL · Docker · Claude Code;
  - Now card.
- **What I bring:**
  1. *Integrations & APIs:* "Built billing and e-invoicing integrations (Stripe, webhooks, certified e-invoicing), and I debug customers' integrations hands-on."
  2. *Building software:* "Backend services with Node.js (NestJS), TypeScript and PostgreSQL in Docker; a real-time Elixir/Phoenix app deployed on Fly.io."
  3. *AI-native workflows:* "I work with Claude Code (skills, subagents, hooks) and an AI-native lifecycle: intent files, specs and automated checks. This site is built that way."
  4. *Explaining tech to non-tech people:* "I train customers' teams and translate between stakeholders and developers, as I did as Scrum Master."
- **Projects** (index rows):
  1. **Mi Diario Financiero:** personal finance app for conscious money tracking. Java 21 + Spring Boot 3.5 API (JWT, JPA, PostgreSQL) and a React 19 + TypeScript frontend. Being reworked with an AI-native lifecycle: intent files, staged plan and a weekly review agent. Link: demo video, `https://www.youtube.com/watch?v=AM_FFu9dAJQ` (the code repository is private).
  2. **AirportOps:** real-time shift and turnaround coordinator inspired by airport ground handling. Elixir, Phoenix LiveView, PubSub, Ecto, Postgres (Neon), deployed on Fly.io. Link: github.com/EmilioChacon/AirportOps (public).
  3. **This portfolio:** React, Vite and Tailwind CSS; content in JSON; CI checks that block unapproved metrics; AI-native SDLC docs. Link: `https://github.com/EmilioChacon/PORTFOLIO-CV-2026` (made public at launch).
- **Experience:** the same data, with the developer roles' bullets first where both exist.
- **Skills, FDE order:**
  - Languages & frameworks: TypeScript, JavaScript, Node.js (NestJS), React, Java (Spring Boot), Elixir (Phoenix).
  - Integrations: REST, webhooks, Stripe, OpenAPI/Swagger.
  - Data & infrastructure: PostgreSQL, SQL, Docker, Git, Linux, Fly.io.
  - AI: Claude Code (skills, subagents, hooks), AI-native SDLC.
  - Customer-facing: onboarding, training, stakeholder management.

### 2.4 Shared sections

- **Education & certifications:**
  - Higher VET Diploma in Multiplatform Application Development (DAM), DigitechFP, 2024–2026;
  - Degree in Human Nutrition, University of Alicante, 2018–2022;
  - English C1 (Cambridge);
  - certifications: Claude Academy (Claude 101; Claude Code 101; Claude Code in Action), Google Build with AI 2026 (attendee), JetBrains Introduction to Java.
- **Contact:** heading *"Get in touch"*, lead *"Send me a message and I'll get back to you."* Form (R5), plus LinkedIn and GitHub links. No email, phone or CV (R8).
- **Footer:** © 2026 Emilio De La Peña Chacón · LinkedIn · GitHub · "How this site is built" (link to `docs/sdlc/` in the repository).
- **Track switcher** in the header of `/csm/` and `/fde/`: "CSM | FDE" (R11).

## 3. Content model (`src/content/`)

| File | Shape (main fields) |
|---|---|
| `profile.json` | `name`, `location`, `workMode`, `languages[]`, `links{linkedin, github}`, `photo?`, `now{role, company, since}` |
| `facets.json` | `home`, `csm`, `fde`: each with `meta{title, description, ogImage}`, `eyebrow`, `headline`, `lead`, `chips[]`, `pillars[{title, body, chips?}]`, `sections[]` (order), `projectIds[]`, `skillGroups[]` (order), `metricIds[]`. `home` also has `doors[]` and `nowBefore`. |
| `experience.json` | `[{id, company, role, start, end?, mode, bullets{csm[], fde[]}?, bullets[], skills[]}]` |
| `projects.json` | `[{id, title, summary, tags[], link?, linkLabel?}]` |
| `skills.json` | `{groupId: {label, items[]}}` |
| `education.json` | `{education[], certifications[], languages[]}` |
| `metrics.json` | `[{id, text, approved: "YYYY-MM-DD"}]`, **empty at launch** unless Emilio approves entries |
| `blocklist.local.json` | `names[]`. **Gitignored, never committed.** Optional: the validator uses it when present (on Emilio's machine) |

## 4. Technical design

- **Stack:** React 19, Vite, Tailwind CSS v4 (`@tailwindcss/vite`), `lucide-react` and `@fontsource-variable/inter`. Remove `postcss`, `autoprefixer`, the old `src/index.css`, the shadcn tokens, the `tw-animate-css` import and `src/data/`.
- **Multi-page build:** `vite.config.js` sets `build.rollupOptions.input` to `index.html`, `csm/index.html` and `fde/index.html`. Each HTML sets `<html lang="en" data-facet="…">` and holds its static `<head>` (R1) and the hidden static Netlify form used for form detection. `src/main.jsx` reads `data-facet` and renders `<App facet>`. No router.
- **Components** (`src/components/`), ported from the Astro attempt's components: `Header`, `Hero` (with `NowCard`/photo), `FacetDoors`, `NowBefore`, `Pillars`, `ProjectIndex`, `Experience`, `SkillsEducation`, `Contact`, `Footer`.
- **OG images:** one 1200×630 PNG per page in `public/og/`: text only, in the design colors, made once during Build.
- **Hosting:** Netlify, configured in `netlify.toml` (`npm run build`, publish `dist`), with deploy previews on pull requests. Form notifications go to Emilio's email (set in the Netlify UI, not in the repo).
- **Analytics:** PostHog (EU cloud), already wired in `src/main.jsx` through `VITE_PUBLIC_POSTHOG_PROJECT_TOKEN` and `VITE_PUBLIC_POSTHOG_HOST`. Those values live in `.env` locally and in Netlify's environment settings, never in the repository. It runs in cookieless mode (`persistence: "memory"`), so the site needs no consent banner. Events: page views per page, clicks on the track doors, LinkedIn and GitHub link clicks, and contact form submissions. *(The cookieless setting is Claude's call.)*

## 5. Project knowledge

- `CLAUDE.md`: commands; content-only edits go in `src/content/`; the confidentiality rule (no figure without Emilio's approval, no confidential employer information, public docs describe the work and never personal plans); a "Things Claude gets wrong" list.
- `.claude/skills/update-portfolio/SKILL.md`: the update workflow:
  1. edit JSON only;
  2. keep the track keywords;
  3. ask before any metric;
  4. run `npm run check`;
  5. open a PR and check the deploy preview.

## 6. Quality gates

`scripts/validate-content.mjs` (no dependencies) runs as `prebuild`, so neither Netlify nor CI can ship invalid content. It checks:

1. Required fields are present. Every referenced id (`projectIds`, `metricIds`, `skillGroups`) exists.
2. No placeholders (`X%`, `TODO`, `TBD`, `lorem`).
3. Every metric has a valid `approved` date (R6).
4. No security-incident vocabulary, case-insensitive (R7): `vulnerab`, `exploit`, `breach`, `pentest`, `penetration test`, `cve-`, `security incident`, `security issue`. Plus the names in `blocklist.local.json` when present.
5. No `tel:`, `mailto:` or `.pdf` links (R8). No availability phrases (R12): `open to work`, `available for`, `ready for interviews`.
6. **Keyword eval:** each track's copy contains its core keywords.
   - CSM: "Technical Customer Success Manager", "onboarding", "implementation", "API".
   - FDE: "integration", "REST", "webhook", "TypeScript", "AI".

Plus Vitest smoke tests, one per page: the right headline renders, the Now card shows without a photo, and there is no CV, `tel:` or `mailto:` link. ESLint as today. GitHub Actions runs `npm run check` on every pull request (R14).

## 7. Constraints → requirements

| Intent constraint | Met by |
|---|---|
| 1. Consistent with LinkedIn | R3, §2 copy taken from the live profile, quarterly review (Maintain) |
| 2. No confidential employer information | R6, R7, validator checks 3–4, `CLAUDE.md` rule, update skill |
| 3. Privacy (no CV, phone, address, email) | R8, validator check 5, smoke tests |
| 4. No overclaiming on FDE | R4, R13, Emilio's copy review |
| 5. English only | §2 copy, `lang="en"` |
| 6. Easy to update | R2, §3 content model, §5 update skill |
| 7. Fast to ship | Existing stack, Stitch design, components ported from the Astro attempt |

## 8. Open questions

Resolved on 2026-12-15:
- Metrics: `portfolio-size` and `diagnosis-time` are approved (§2.2).
- Mi Diario Financiero links to its demo video (§2.3).
- The copy stays neutral, as R12 says.
- This repository is made public at launch, so "This portfolio" and the footer link to `docs/sdlc/` work.
- No implementation case study at launch: the drafted steps did not reflect how the work is really done. A real case, written by Emilio, can be added later as a content update.

## 9. Areas of concern

| Concern | Owner |
|---|---|
| Accuracy and confidentiality of the work bullets | Emilio |
| Public docs and commit messages never mention personal plans or confidential matters; only the work itself | Claude |
| Domain and DNS cutover from the old site (Netlify account access) | Emilio, with Claude guiding |
| Making repositories public (irreversible exposure of history) | Emilio |
| Stitch accent colors fail AA as text; solved with `terracotta-ink` and `ink-muted` | Claude (design-system.md) |
| SPA rendering: content needs JavaScript; head metadata is static, so previews work | Claude (accepted trade-off) |
