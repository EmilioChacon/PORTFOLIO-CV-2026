# Plan 003 · Phone menu and company tenure

Spec: [`spec.md`](spec.md) (approved 2026-12-17). Each task is test-first: write the test, watch it fail, make it pass, run the suite.

## Task 1 · Company tenure in the timeline (R4–R7)

- `src/lib/experience.js`: `spanOf(roles) → { start, end }`. Tests: one role; two finished roles (earliest start, latest end); a current role (no end).
- `src/content/employers.json` (new): the Kinnovis entry from spec §3. `src/content/index.js` exports it as `content.employers`. `kinnovis-csm` loses `about`.
- `src/components/Experience.jsx`: a grouped card renders the employer header (`<h3>` name, mode, about, date pill from `spanOf`, `roleLength` total), then its roles with `<h4>` titles; a role's company line and description show only when its company differs from the employer's name.
- Tests (`Experience.test.jsx`): the Kinnovis card shows "Kinnovis", "Jul 2026 – Present" and "6 months" before the first role title; no "Kinnovis · Remote · Full-time" line; "Kypiq" still shown; the single-role cards unchanged.

## Task 2 · Phone header and menu (R1–R3)

- `src/components/Header.jsx`: below `md`, an email icon link (`#contact`, `aria-label` "Get in touch") and a menu button (`aria-expanded`, `aria-controls`, "Open menu" / "Close menu"); the panel lists the same five links and marks the section in view. Closes on link click, on Escape (focus back to the button) and on a second press. The text button and desktop menu show from `md` up.
- Tests (`Header.test.jsx`): the email link; the toggle and `aria-expanded`; five links in the panel; a link click closes it; Escape closes it and focuses the button. Existing tests keep passing (the desktop link names now appear twice once the panel is open, so they query the `Main` navigation).

## Task 3 · Validator, design system and docs

- `scripts/validate-content.mjs`: loads `employers`; every `group` has an employer; every employer has `name`, `mode` and `about`. Tests for both failures.
- `docs/sdlc/design-system.md`: the Header and Timeline rows. `CLAUDE.md` and the `update-portfolio` skill mention `employers.json`.
- `npm run check`, then a browser check at 360px and 1440px on both pages.
