# Intent 003 · Phone navigation and time at each company

Author: Emilio De La Peña Chacón (with Claude) · Status: **accepted** · Created: 2026-12-17
Builds on: [Intent 002](../002-design-revision/intent.md)

## Problem

Reading the live site on a phone showed two gaps:

- **There is no way to move between sections on a phone.** The section menu is hidden below
  768px, so a visitor can only scroll. The header still shows the full "Get in touch"
  button, which takes most of the bar's width next to the name.
- **The timeline undersells the time at a company.** The Kinnovis card opens with the
  current role and its own length ("2 months"). The earlier role at the same company, and
  the total time there, only appear further down. A visitor who glances at the card reads
  "two months in the job", not "six months at the company".

## Proposed outcome

- On a phone, the header shows the name and two icon buttons: **email** (to the contact
  section) and **menu**, which opens the list of sections. On wider screens the header
  stays as it is.
- A card with several roles at the same company opens with the company and the total time
  there ("Kinnovis · Jul 2026 – Present · 6 months"), as LinkedIn does. Each role keeps its
  title, its dates and its own length underneath.

## Affected users and systems

- **People who look me up professionally**, mostly on a phone when they first open a link.
- **Systems:** the header and experience components, the experience content and its
  validation, tests, and the design system document.

## Constraints

All of 001's and 002's constraints still apply. In addition:

1. **Nothing on a phone leaves the page.** The email button goes to the contact form; it
   is not a `mailto:` link, and no email address appears anywhere (001).
2. **The menu works without a mouse.** It opens and closes from the keyboard, says whether
   it is open, and closes when a section is chosen.
3. **Lengths stay computed.** The company total comes from the role dates, never typed by hand.

## Open questions

None.
