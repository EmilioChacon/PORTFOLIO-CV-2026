# Intent 001 · Relaunch emiliochacon.dev around two areas of expertise

Author: Emilio De La Peña Chacón (with Claude) · Status: **accepted** · Created: 2026-12-15

## Problem

emiliochacon.dev still presents me as a "Backend Developer" with Java console exercises.
My work has moved on. I now work in Technical Customer Success, after a full-stack
developer role on the same product, and my profile spans two areas: **Technical Customer
Success** and **customer-facing engineering** (forward deployed engineering).

My LinkedIn profile already tells the current story. Anyone who follows the link to my
site sees an older, different one.

## Proposed outcome

- In under 30 seconds, a visitor understands who I am, finds the area they care about,
  and has an obvious way to contact me (contact form or LinkedIn).
- One home page that explains the bridge ("I speak engineering and business"), and one
  page per area: `/csm` and `/fde`.
- The site says the same thing as LinkedIn: same titles, dates and wording.
- Updating it is a conversation with Claude: content lives in data files, and a project
  skill and checks keep each update safe.
- Live before **2026-12-20**, with the link updated on LinkedIn.

## Affected users and systems

- **People who look me up professionally:** customers, peers and companies
  in B2B SaaS and in AI and integration work. They read in English and skim on desktop
  and mobile.
- **Me**, as the maintainer.
- **Systems:** this repository (React, Vite and Tailwind), Netlify hosting and forms, the
  emiliochacon.dev domain, and the old site (`portfolio-cv`), which this one replaces.

## Constraints

1. **Consistent with LinkedIn:** titles, dates and claims match the live profile.
2. **No confidential employer information:** no customer names, no internal details,
   and no figures I have not explicitly approved.
3. **Privacy:** no downloadable CV, phone number, postal address or plain-text email.
   Contact goes through a form, LinkedIn and GitHub.
4. **No overclaiming:** only claims I can back with an example.
5. **English only** at launch.
6. **Easy to update:** all copy lives in content files, not in components.
7. **Fast to ship:** reuse the existing stack and the existing Stitch design
   ("Warm Editorial Craft").

## Open questions

- Professional photo: none yet. The site launches without it and the photo is added
  later, as the first content update.
