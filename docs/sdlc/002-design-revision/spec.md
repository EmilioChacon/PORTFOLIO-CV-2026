# Spec 002 · CSM home page, section menu and experience timeline

From: [`intent.md`](intent.md) · Builds on: [Spec 001](../001-portfolio-relaunch/spec.md) · Design system: [`../design-system.md`](../design-system.md)
Author: Claude, reviewed by Emilio · Status: **approved** · 2026-12-16

Mockups reviewed with Emilio in the browser before this spec: the hero (clock line and
facts strip) and the experience timeline. Everything in 001 still applies unless this spec
replaces it (§1.2).

## 1. Requirements

### 1.1 New requirements

| ID | Requirement |
|---|---|
| R1 | Two pages: `/` presents the Technical CSM profile and `/fde/` the forward deployed engineering profile. `/csm/` and `/csm` redirect (301) to `/`. Each page keeps its own static `<head>` metadata. `/` keeps "Technical Customer Success Manager" in its `<title>`. |
| R2 | The page background is white (`#FFFFFF`), the white of the Stitch header. |
| R3 | **Header:** a floating white bar with the name, the section menu *About · Projects · Experience · Skills · Contact* and a "Get in touch" button. Every link stays on the current page. The menu marks the section in view. |
| R4 | **Hero:** clock line, title (`<h1>`), employer line, employer description, lead, two buttons and the facts strip, in that order. No location pill and no Now card. |
| R5 | **Clock line:** the current time in Madrid, in bold ink, and how far it is from the visitor's own time ("6 h ahead of you (01:14 your time)", "4 h 30 min behind you…", "same time zone as you"). It is computed in the visitor's browser and refreshes on its own. The clock sends and stores nothing; the cookieless analytics from 001 records the browser time zone with each visit, as it already did. If the visitor's time zone cannot be read, the line shows the Madrid time only. |
| R6 | **Buttons:** the primary one is "Get in touch" (to `#contact`) and the secondary one is "More about me ↓" (to `#experience`). No hero button leaves the site. |
| R7 | **Experience timeline:** newest first, with the LinkedIn wording. Every role uses the same block: title first, then *company · mode*, then an optional one-line description of what the company or product is, and the dates on the right. Consecutive roles at the same employer share one card. Each role ends with a pill bar labelled "Tech stack" or "Skills". The length of each role ("4 months", "1 yr 10 months") is computed from its dates, counting the first and last month as LinkedIn does, worded "1 month", "4 months", "1 yr", "2 yrs", "1 yr 10 months". |
| R8 | Both pages list all projects. Project links open in a new tab. |
| R9 | `/fde/` is self-contained. It has no link to LinkedIn, and no header or hero link to `/`. Its only link to another page is the footer cross-link (R10). |
| R10 | **Footer cross-link:** each page links to the other profile ("Looking for a Forward Deployed Engineer? See my FDE profile →" on `/`, and the CSM equivalent on `/fde/`). |
| R11 | With a photo in `profile.json`, the hero shows it in a right-hand column. Without one, the hero is a single column. |
| R12 | All new copy (facts, employer description, menu labels, button labels, cross-links) lives in `src/content/*.json`, as 001-R2 requires. |

### 1.2 Changes to spec 001

- **Replaced:**
  - 001-R1 (three pages), by R1;
  - 001-R3 (the `/csm/` eyebrow and title), by R1;
  - 001-R10 (Now card), by R4 and R11;
  - 001-R11 (track switcher and links back to the home page), by R9 and R10.
- **Unchanged:** 001-R2 and R4–R9, R12–R14. Metrics still need an approved date, the
  security and blocklist checks stay, and there is still no CV, phone number or email.

## 2. Pages

### 2.1 Layout shared by both pages

Order (as in the Stitch design): Header → Hero (`#about`) → What I bring → Projects
(`#projects`) → Experience (`#experience`) → Skills & education (`#skills`) → Contact
(`#contact`) → Footer.

- **Header:**
  - floating bar, white at 90% with a blur, fully rounded, sticky near the top (the Stitch header);
  - the name links to `#about`;
  - the menu shows from tablet width up; on phones the bar shows the name and the "Get in touch" button only *(Claude's call)*.
- **Hero:**
  1. **Clock line:** *"It's **07:14** in Madrid · 6 h ahead of you (01:14 your time)"*.
  2. **Title** (`<h1>`).
  3. **Employer line:** *"@ Kinnovis"*, with the "@" in olive.
  4. **Employer description**, in Kinnovis' own words (source: kinnovis.com, read on 2026-12-16): *"Award-winning self-storage software: one platform for rentals, billing and access control, trusted by facilities across Europe and beyond."*
  5. **Lead.**
  6. **Buttons** (R6).
  7. **Facts strip:** three labelled facts separated by hairlines: *Based in* Madrid, Spain · *Works* Remote · EMEA · *Languages* English C1 · Spanish.
- **What I bring:** four pillars, the copy unchanged from 001 for now.
- **Projects:** all three projects from 001 (Mi Diario Financiero, AirportOps, this portfolio), on both pages.
- **Experience:** the timeline (R7, §2.4).
- **Skills & education:** as in 001, with the page's skill order.
- **Contact:**
  - the form, as in 001-R5;
  - beside it, the icon links from 001, limited to the profiles this page allows: LinkedIn and GitHub on `/`, GitHub only on `/fde/`;
  - the form's error message no longer mentions LinkedIn: *"Something went wrong. Please try again in a moment."*
- **Footer:**
  - the cross-link (R10);
  - © year and name;
  - the page's allowed profile links;
  - "How this site is built" (the repository's `docs/sdlc/`).

### 2.2 `/`: Technical CSM

- **Title:** *IT Customer Success Manager*.
- **Employer line and description:** as in §2.1.
- **Lead:** *"I take operators from kickoff to go-live and stay with them after: onboarding, data migrations and team training."*
- **No chips in the hero.** The skills section carries them.
- **Approved metric `portfolio-size`:** moves from the hero into the Kinnovis CSM role, as its second bullet *(Claude's call, so the hero matches the approved mockup)*.
- **Cross-link:** *"Looking for a Forward Deployed Engineer?"*, with the link *"See my FDE profile →"* to `/fde/`.

### 2.3 `/fde/`: Forward Deployed Engineer

- **Same layout and the same clock line and facts strip.**
- **Hero** (decided by Emilio on 2026-12-16, §8):
  - title *"Forward Deployed Engineer"*: it names the profile this page presents;
  - in the slot where `/` shows the employer line: *"I build and debug integrations next to the customer."* (the 001 headline) *(Claude's call, so both heroes keep the same shape)*;
  - no eyebrow and no employer description;
  - the 001 lead, which names the current role, so the page does not present FDE as a job title Emilio holds.
- **Pillars, skills order and developer-first bullets:** as in 001.
- **Cross-link:** *"Looking for a Technical Customer Success Manager?"*, with the link *"See my CSM profile →"* to `/`.

### 2.4 Experience timeline

- **Layout:**
  - a vertical rail on the left with one dot per card; the current card's dot is olive;
  - each card has a white fill, a border and a large radius.
- **Role block, the same for every role:**
  - **title** (`<h3>`);
  - ***company* · mode**;
  - **optional one-line description**, in small muted italic;
  - **on the right:** a date pill and the computed length under it. The pill of the current role is olive.
- **Then:** the bullets (olive dots; approved metrics get a terracotta dot and ink text) and the pill bar.
- **Cards and their roles:**
  1. **Kinnovis card, two roles:**
     - **IT Customer Success Manager**, *Kinnovis* · Remote · Full-time.
       - Description: *"Award-winning self-storage software: rentals, billing and access control in one platform."*
       - Nov 2026 – Present.
     - **Full Stack Developer & Technical Support**, *Kypiq* · Remote · Full-time.
       - Description: *"Self-storage management software that lets operators across Spain rent units 24/7 and run their sites autonomously."* (source: kypiq.com, read on 2026-12-16).
       - Jul 2026 – Oct 2026.
       - The title changes from 001's "Full Stack Developer & Technical Solutions (Kypiq)", as Emilio set it on 2026-12-16.
  2. **Junior Software Developer & Scrum Master**, *Alicante Futura* · Hybrid · Internship · Mar 2026 – Jun 2026.
  3. **Passenger Service Agent**, *Azul Handling* · On-site · Part-time · Jun 2024 – Mar 2026.
  4. **Dietitian-Nutritionist**, *emiliochacon.com* · Online · Self-employed · May 2023 – May 2024.
- **Descriptions** for cards 2–4 are optional and added only with wording Emilio gives.
- **Phones:** the date pill and length move under the company line.
- **Section heading:** eyebrow "Experience", title "Where I've worked". No subtitle.

## 3. Content model changes (`src/content/`)

| File | Change |
|---|---|
| `facets.json` | Keys become `csm` (`meta.path: "/"`) and `fde`; `home` is removed, with its `doors` and `nowBefore`. Each facet gains `crossLink{text, label, href}`, an optional `showEmployer` (`true` on `csm`: the hero shows the employer line and description) and `profileLinks[]` (ids from `profile.links`, e.g. `["linkedin", "github"]` on `csm`, `["github"]` on `fde`), and lists all three `projectIds`. `csm.metricIds` becomes empty. |
| `profile.json` | Adds `timeZone: "Europe/Madrid"`, `city: "Madrid"`, `facts[{label, value}]`, `now.about` (the employer description), `nav{about, projects, experience, skills, contact}` and `cta{primary, secondary}`. Removes `now.context`, `sectionTitles.doors` and `sectionTitles.nowBefore`. |
| `experience.json` | Each entry gains an optional `about` (one line), an optional `group` (consecutive entries with the same `group` share a card: `"kinnovis"`) and an optional `skillsLabel` (`"Tech stack"`; the default is `"Skills"`). `summary` is removed. The Kypiq role gets `company: "Kypiq"` and its new title. `kinnovis-csm` gets `{ "metric": "portfolio-size" }` as its second bullet. |

## 4. Technical design

- **Pages:**
  - `index.html` becomes the CSM page (`data-facet="csm"`, the 001 `/csm/` head metadata, canonical `/`, `og:image` `/og/csm.png`);
  - `csm/index.html` and `public/og/home.png` are removed, `vite.config.js` keeps two inputs, and `scripts/make-og.sh` makes `csm.png` and `fde.png`;
  - `netlify.toml` adds 301 redirects from `/csm/` and `/csm` to `/`.
- **Removed components:** `FacetDoors`, `NowBefore`, `NowCard` and the header track switcher.
- **New logic:** pure functions with unit tests, kept apart from the components:
  - **time difference** between Madrid and a given zone at a given moment, through `Intl`, correct across daylight-saving changes and in half-hour zones;
  - **role length** from "Mon YYYY" dates, counting both end months;
  - **grouping** of consecutive roles by `group`.
- **Clock component:** reads the visitor's zone with `Intl.DateTimeFormat().resolvedOptions().timeZone` and refreshes every 30 seconds. The city and zone come from `profile.json`; the connecting words ("It's", "ahead of you", "your time") are UI labels in the component, as 001-R2 allows.
- **Menu:** marks the section in view with an `IntersectionObserver`. Where none exists (old browsers, tests), the menu simply shows no marked section.
- **Design tokens:**
  - `canvas` becomes `#FFFFFF`;
  - a new `surface-subtle: #F6F3EF` fills the pill bars and the date pills;
  - `design-system.md` is updated with the header, the hero and the timeline.
- **Project docs:** `CLAUDE.md`, the `update-portfolio` skill and the README say "two pages" and describe the new fields.
- **Analytics:** unchanged (PostHog autocapture, no custom events).

## 5. Quality gates

- **Validator** (`scripts/validate-content.mjs`):
  - facets are `csm` and `fde`;
  - allowed internal links are `/` and `/fde/`, plus `#` anchors and images in `public/`;
  - every `profileLinks` id exists in `profile.links`;
  - `profile.timeZone` is a zone `Intl` accepts;
  - `facts` is not empty;
  - the keyword checks stay as in 001.
- **Unit tests:**
  - time difference: same zone, New York, India (+5:30), and a week when Europe and the US change clocks on different dates;
  - role length: same month, under a year, over a year, Present;
  - grouping.
- **Page tests:**
  - `/` has the role title as `<h1>`, "Get in touch" pointing to `#contact` and "More about me" to `#experience`, every menu link pointing to a section on the page, and a cross-link to `/fde/`;
  - `/fde/` has no `linkedin.com` link, and its only link to another page is the cross-link to `/`;
  - both pages list all projects;
  - the static HTML entries are `index.html` and `fde/index.html` only;
  - `netlify.toml` redirects `/csm/`.
- **CI:** `npm run check` passes (001-R14).

## 6. Intent constraints → requirements

| Intent 002 constraint | Met by |
|---|---|
| 1. No hero action leaves the site | R6, R9, page tests |
| 2. The clock sends nothing | R5, the clock component (no network call, nothing stored) |
| 3. Existing links keep working | R1 redirects, `netlify.toml` test |
| 4. MVP scope: copy carried over | §2 copy, mostly from 001 |
| 001 constraints | §1.2 (unchanged requirements) |

## 7. Approaches considered

- **Page structure:**
  - **(A, chosen)** The home page *is* the CSM profile, and `/fde/` is a separate, self-contained page.
  - **(B)** A home page covering both profiles, with every section, plus `/csm/` and `/fde/`.
  - B needs a title that speaks for two roles, which is the generic headline this change removes, and three pages to keep consistent. A matches the role in the hero and keeps one page per profile.
- **Location line:** five options were mocked up:
  - a dateline;
  - the local time;
  - a facts strip;
  - two mixes of the local time and the facts strip: the clock inside the strip, or the clock sentence above the title with the strip below.
  - Emilio chose the second mix: the clock sentence above the title and the strip below. It is the most useful fact for someone in another time zone, and it is not the stock pill.
- **Timeline card:**
  - a first version led the Kinnovis card with the company name. Its roles looked different from every other card.
  - The chosen version uses one role block everywhere, with the title first.

## 8. Open questions

Resolved on 2026-12-16:
- **`/fde/` hero title:** "Forward Deployed Engineer" (§2.3). The other options were the 001 sentence as the title, and the CSM title, which would show the other profile first.

## 9. Areas of concern

| Concern | Owner |
|---|---|
| Role titles and dates match LinkedIn, including the renamed Kypiq role | Emilio |
| Company descriptions use each company's public wording and no figures | Claude (sources in §2) |
| Public docs and commit messages describe the work only | Claude |
| Clock accuracy across daylight-saving changes | Claude (unit tests, §5) |
