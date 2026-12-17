---
name: update-portfolio
description: Use when Emilio asks to change the content of his portfolio site (emiliochacon.dev): experience, projects, skills, certifications, education, photo, page copy or figures.
---

# Update the portfolio content

Content changes are data changes. The site rebuilds itself from `src/content/*.json`.

1. **Find the right file.** Page copy → `facets.json` (`csm` is the home page, `fde` is `/fde/`); jobs → `experience.json` (the company header of grouped roles → `employers.json`); projects → `projects.json`; skills → `skills.json`; education, certifications, languages → `education.json`; contact info, the facts strip, the current employer line, menu labels and section titles → `profile.json`; photo → put the image in `public/` and set `profile.photo` (e.g. `"/photo.jpg"`).
2. **Edit only JSON** (and `public/` for images). Do not touch components for a content change.
3. **Figures need a yes.** Before adding any number or result from Emilio's work, ask him and wait for an explicit yes. Then add it to `metrics.json` with `approved` set to today's date, and reference it by id.
4. **Keep it consistent with LinkedIn** (titles, dates, wording) and keep each page's keywords.
5. **If a page title or description changes,** update the matching HTML entry (`index.html` for the CSM page, `fde/index.html`) and run `bash scripts/make-og.sh`.
6. **Verify:** `npm run check` must pass. Then look at the page with `npm run dev`.
7. **Ship:** commit on a branch, open a pull request, check the Netlify deploy preview, then merge.
