# Spec 003 · Phone menu and company tenure in the timeline

From: [`intent.md`](intent.md) · Builds on: [Spec 002](../002-design-revision/spec.md) · Design system: [`../design-system.md`](../design-system.md)
Author: Claude, reviewed by Emilio · Status: **approved** · 2026-12-17

Everything in 001 and 002 still applies unless this spec replaces it (§1.2).

## 1. Requirements

### 1.1 New requirements

| ID | Requirement |
|---|---|
| R1 | **Phone header (below 768px):** the name on the left; on the right, two round icon buttons of at least 44×44px: **email** (an envelope icon, a link to `#contact`, accessible name "Get in touch") and **menu** (a three-line icon, accessible name "Open menu", or "Close menu" with an × icon while open). The text "Get in touch" button is not shown at this width. |
| R2 | **Phone menu:** the menu button opens a panel under the header bar with the five sections (*About · Projects · Experience · Skills · Contact*), the same labels and targets as the desktop menu, the section in view marked. The button reports `aria-expanded` and points to the panel with `aria-controls`. The panel closes when a section is chosen, when Escape is pressed (focus goes back to the button) and when the button is pressed again. |
| R3 | **From 768px up** the header is unchanged from 002-R3. |
| R4 | **Company header in grouped cards:** a card with more than one role opens with a header: the company name, its work mode, its one-line description, and on the right a date pill from the first role's start to the last role's end ("Jul 2026 – Present") with the total length under it ("6 months"). The total counts every month from the earliest start to the latest end, as LinkedIn does. |
| R5 | **Roles inside a grouped card:** title, then the date pill and the role's own length, as in 002-R7. The *company · mode* line and the description appear only when the role's company differs from the card's company (the Kypiq role keeps "Kypiq" and its description; the Kinnovis role drops them, since the header says it). The bullets and pill bars are unchanged. |
| R6 | Cards with a single role are unchanged (002-R7). |
| R7 | The company name, mode and description of a grouped card live in `src/content/` (001-R2). The total length is computed (intent constraint 3). |

### 1.2 Changes to spec 002

- **Replaced:** 002-R7's rule that every role, grouped or not, shows the same block. Grouped
  roles now sit under a company header (R4, R5). 002 §7 recorded the opposite choice; this
  spec reverses it because the first glance has to show the time at the company.
- **Unchanged:** everything else, including the desktop header and the single-role cards.

## 2. Pages

### 2.1 Phone header

```
┌──────────────────────────────────────┐
│ Emilio Chacón              (✉)  (☰) │
└──────────────────────────────────────┘
  ┌────────────────────────────────────┐   ← only while open
  │ About                              │
  │ Projects                           │
  │ Experience   (marked when in view) │
  │ Skills                             │
  │ Contact                            │
  └────────────────────────────────────┘
```

- The panel uses the header's look: white, 1px border, large radius, a soft shadow. It
  floats over the page and does not push it down.
- The icon buttons: the email one is the primary style (olive fill), the menu one the
  secondary style (white with a border).

### 2.2 Kinnovis card

```
Kinnovis                                   [Jul 2026 – Present]
Remote · Full-time                                     6 months
Award-winning self-storage software: rentals, billing and access
control in one platform.
────────────────────────────────────────────────────────────────
IT Customer Success Manager                [Nov 2026 – Present]
                                                       2 months
• bullets …   [Skills pills]
────────────────────────────────────────────────────────────────
Full Stack Developer & Technical Support   [Jul 2026 – Oct 2026]
Kypiq                                                  4 months
Self-storage management software that lets operators across
Spain rent units 24/7 and run their sites autonomously.
• bullets …   [Tech stack pills]
```

- **Headings:** the company name is the card's `<h3>`; the role titles inside become `<h4>`
  with the same size as single-role titles, so the title still reads as the main line of
  each role.
- **Pills:** the header pill is olive while the company is current; the role pills keep 002's rule.
- **Phones:** as in 002, the pill and length move under the text.

## 3. Content model changes (`src/content/`)

| File | Change |
|---|---|
| `employers.json` (new) | `[{ "id": "kinnovis", "name": "Kinnovis", "mode": "Remote · Full-time", "about": "Award-winning self-storage software: rentals, billing and access control in one platform." }]`. One entry per `group` used in `experience.json`. |
| `experience.json` | `kinnovis-csm` loses its `about` (it moves to the employer). Everything else stays. |

## 4. Technical design

- **New pure function** in `src/lib/experience.js`: `spanOf(roles)` returns
  `{ start, end }` (the earliest start and, if any role is current, no end, otherwise the
  latest end). The header passes it to the existing `roleLength`.
- **Experience component:** a grouped card renders the employer header from
  `employers.json`, then each role with the rule in R5.
- **Header component:** the phone buttons and panel live in the same component, shown
  below `md` only. Open state is local; Escape is handled on the panel and the button.
  Icons come from `lucide-react` (`Mail`, `Menu`, `X`). The labels "Open menu" and
  "Close menu" are UI labels in the component (001-R2 allows it).
- **Design system:** the Header and Timeline rows describe the phone header and the
  company header.

## 5. Quality gates

- **Validator:** every `group` in `experience.json` has an entry in `employers.json`, and
  every employer has `name`, `mode` and `about`.
- **Unit tests:** `spanOf` with one role, with a current role, and with all roles finished.
- **Page tests:**
  - the Kinnovis card shows "Kinnovis", "Jul 2026 – Present" and "6 months" before the
    first role title;
  - the Kinnovis role has no "Kinnovis · Remote · Full-time" line; the Kypiq role keeps "Kypiq";
  - the phone email button links to `#contact` and is named "Get in touch";
  - the menu button toggles `aria-expanded`, the panel lists the five section links,
    choosing one closes it, and Escape closes it and returns focus to the button.
- **Browser check:** at 360px and 1440px, both pages.
- **CI:** `npm run check` passes.

## 6. Intent constraints → requirements

| Intent 003 constraint | Met by |
|---|---|
| 1. Nothing on a phone leaves the page | R1 (the email button is a `#contact` link), page test |
| 2. The menu works without a mouse | R2, page tests |
| 3. Lengths stay computed | R4, R7, `spanOf` tests |

## 7. Approaches considered

- **Phone menu:**
  - **(A, chosen)** An icon button that opens a panel under the bar. Every section is one tap away, and the bar stays one line.
  - **(B)** A row of section links that scrolls sideways under the bar. It needs no button, but the last sections are hidden off screen.
- **Company tenure:**
  - **(A, chosen)** A company header on grouped cards, as on LinkedIn.
  - **(B)** Keep the role blocks and add "6 months at Kinnovis" to the first role. Shorter, but it puts two lengths on one role and reads as a footnote.

## 8. Areas of concern

| Concern | Owner |
|---|---|
| The company total matches what LinkedIn shows | Emilio |
| Focus and Escape behaviour of the menu on a real phone | Claude (tests), Emilio (phone) |
