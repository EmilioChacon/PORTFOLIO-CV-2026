# emiliochacon.dev

Personal site with three static pages: `/` (home), `/csm/` (Technical CSM) and `/fde/` (Forward Deployed Engineer).
React 19 + Vite multi-page build + Tailwind CSS 4. Hosted on Netlify. How it was planned: `docs/sdlc/`.

## Commands
- `npm run dev`: local server (needs `.env` with the PostHog variables, see `.env.example`)
- `npm run check`: lint, tests, content validation and build. Run it before every commit.
- `npm run validate`: content checks only
- `bash scripts/make-og.sh`: regenerate link-preview images after changing a page title

## Where things live
- **All copy lives in `src/content/*.json`.** Components hold layout and UI labels only. Content updates should touch JSON (and `public/` for images), never components.
- `facets.json`: one entry per page (meta, headline, lead, chips, pillars, `sections` order, project, skill and metric ids).
- `metrics.json`: every figure needs `approved: "YYYY-MM-DD"`. Experience bullets reference metrics as `{ "metric": "<id>" }`.
- `scripts/validate-content.mjs`: runs before every build; a failing check stops the deploy.
- `docs/sdlc/`: intent, spec and plan for each change (`NNN-topic/`), plus the design system.

## Rules
- Never add a work figure without Emilio's explicit approval, and never publish confidential employer information.
- Public docs, code comments and commit messages describe the work, not personal plans.
- No CV download, phone number, postal address or plain-text email anywhere.
- English only. Keep the page keywords the validator checks.

## Things Claude gets wrong
- Internal links need the trailing slash: `/csm/`, `/fde/`, never `/csm`.
- The contact form exists twice: the React form and the hidden static copy in each HTML entry (for Netlify). Keep field names in sync.
- `terracotta` and `slate` are decoration colors. For text use `terracotta-ink` and `ink-muted` (AA contrast).
- Page `<head>` metadata is static in `index.html`, `csm/index.html` and `fde/index.html`; update it together with `facets.json` meta (a test checks they match).
