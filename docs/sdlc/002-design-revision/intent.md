# Intent 002 · A home page with substance, a clear next step and one profile per page

Author: Emilio De La Peña Chacón (with Claude) · Status: **accepted** · Created: 2026-12-16
Builds on: [Intent 001](../001-portfolio-relaunch/intent.md)

## Problem

The first build (001) works, but reviewing it next to the Stitch design showed three gaps:

- **The home page is thin.** It shows two "doors" and a short Now / Before list. Experience,
  skills and projects live only on `/csm/` and `/fde/`, so a visitor who lands on the home
  page sees almost nothing about the work and has little reason to go further.
- **There is no section menu and no clear next step.** The header shows only the name and
  "Contact". The hero has no primary action on the home page, and on the track pages the
  second button sends visitors away to LinkedIn.
- **The hero talks around the role.** "I speak engineering and business" is generic, and the
  location pill above it is a stock pattern that adds nothing.

## Proposed outcome

- The home page **is** the Technical CSM profile, complete: about, what I bring, projects,
  experience, skills and contact, reachable from a menu like the Stitch design's.
- The hero says what I do today (my role, then the company and what it does, in its own
  words), followed by one primary action (**get in touch**) and one secondary action
  (**more about me**, which goes to the experience). No hero action leaves the site.
- `/fde/` becomes a self-contained page for the forward deployed engineering profile. A
  visitor who arrives there sees that profile only, with a single way across to the other
  profile in the footer (and the same the other way round).
- Experience reads as a timeline, newest first, with the same wording as LinkedIn.
- The location line becomes something useful: my local time in Madrid and how far it is
  from the visitor's own time.
- The look stays "Warm Editorial Craft", on a white background.

## Affected users and systems

- **People who look me up professionally**, as in 001.
- **Me**, as the maintainer: still one set of content files for both pages.
- **Systems:** this repository (pages, components, content, validator, tests), the Netlify
  configuration (redirects) and the design system document.

## Constraints

All of 001's constraints still apply (consistent with LinkedIn, no confidential employer
information, privacy, no overclaiming, English only, easy to update). In addition:

1. **No action that leaves the site in the hero.** The main path is to contact or read more.
2. **The clock sends nothing.** It reads the visitor's time zone in their browser and makes no
   network call. The cookieless analytics from 001 records the browser time zone as a coarse
   location, as it does for every visit.
3. **Existing links keep working.** Anyone holding a `/csm/` link lands on the home page.
4. **MVP scope.** The copy is carried over from 001 with the edits listed in the spec.
   Rewriting it is a separate, later change.

## Open questions

None. The `/fde/` hero title was settled on 2026-12-16 (spec 002, §8).
