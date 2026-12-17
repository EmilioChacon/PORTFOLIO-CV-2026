# Design revision: implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the three-page site into two self-contained pages: `/` (Technical CSM) and `/fde/`. Both get a section menu, a hero with a local-time line and a facts strip, an experience timeline and footer cross-links, on a white background.

**Architecture:** The same Vite multi-page React app, with two HTML entries instead of three. `index.html` becomes the CSM page (`data-facet="csm"`), and Netlify redirects `/csm/` to `/`. Three pieces of logic live in `src/lib/` as pure, tested functions and one hook: the time difference, role length with grouping, and the section in view. Components stay layout-only, and all copy stays in `src/content/*.json`.

**Tech Stack:** React 19, Vite 8, Tailwind CSS 4.3, lucide-react, Vitest 5 (jsdom, Testing Library), ESLint 10, Netlify.

**Spec:** [`spec.md`](spec.md) (R1–R12, copy in §2, content model in §3). Design tokens: [`../design-system.md`](../design-system.md).

## Global Constraints

- Work on branch `feat/design-revisions`. Never commit to `main`. Run `npm run check` before every commit.
- Everything in spec 001 that §1.2 of spec 002 keeps still holds:
  - English only;
  - no `tel:`, `mailto:` or `.pdf`;
  - metrics need `approved` dates;
  - blocked security terms and availability phrases;
  - only public links.
- Internal links: `/` and `/fde/` only, with the trailing slash, plus `#` anchors. Never `/csm/`.
- **No link in the hero leaves the page** (R6).
- **`/fde/` never links to LinkedIn.** Its only link to another page is the footer cross-link to `/` (R9).
- The clock never sends or stores anything about the visitor (R5): no network call, no storage.
- Copy comes from spec §2 verbatim. Components hold layout and UI labels only.
- `terracotta` and `slate` are decoration colors; text uses `terracotta-ink` and `ink-muted`.
- Public docs, comments and commit messages describe the work only.
- Commit messages end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. **Anchor jumps hidden under the floating header.** A menu click must land the section heading below the bar: `scroll-padding-top` on `html` (Task 3), checked in the browser in Task 7.
2. **Phones at 360px.** The display-size title, long role titles next to date pills, and the facts strip must not overflow horizontally. Checked in Task 7 (`scrollWidth <= innerWidth`).
3. **A visitor in `UTC` or a fixed-offset zone** must still get a sensible clock line. Test in Task 1.
4. **A visitor whose clock is on the previous day** (Los Angeles in the early morning in Madrid) sees their own time, with no date confusion. Test in Task 1.
5. **Old deep links** (`/csm/#contact`, `/csm/anything`) land on `/`. Test in Task 2 (`/csm/*` redirect).

---

### Task 1: Time and experience logic

**Files:**
- Create: `src/lib/time.js`, `src/lib/time.test.js`, `src/lib/experience.js`, `src/lib/experience.test.js`

**Interfaces:**
- Produces: `formatTime(timeZone: string, date: Date): string`, which returns 24-hour `"HH:MM"`.
- Produces: `timeDifference(homeZone: string, visitorZone: string, date: Date): string`. It returns one of three phrases:
  - `"same time zone as you"`;
  - `"<span> ahead of you (<visitor HH:MM> your time)"`;
  - `"<span> behind you (…)"`.
  - `<span>` is `"6 h"` or `"4 h 30 min"`.
  - It throws `RangeError` for an invalid zone (Intl does that).
- Produces: `roleLength(start: string, end: string | undefined, today: Date): string`. Dates look like `"Nov 2026"`, and `end` undefined means the role is current.
- Produces: `groupRoles(entries: Array<{ group?: string }>): Array<Array<entry>>`, which groups consecutive entries that share a `group`.

- [ ] **Step 1: Write the failing tests** (`time.test.js`, at `const AT = new Date('2026-12-16T06:14:00Z')`):

```js
it('formats Madrid time', () => expect(formatTime('Europe/Madrid', AT)).toBe('07:14'))
it('same zone', () => expect(timeDifference('Europe/Madrid', 'Europe/Madrid', AT)).toBe('same time zone as you'))
it('New York', () => expect(timeDifference('Europe/Madrid', 'America/New_York', AT)).toBe('6 h ahead of you (01:14 your time)'))
it('India, half-hour zone', () => expect(timeDifference('Europe/Madrid', 'Asia/Kolkata', AT)).toBe('4 h 30 min behind you (11:44 your time)'))
it('UTC', () => expect(timeDifference('Europe/Madrid', 'UTC', AT)).toBe('1 h ahead of you (06:14 your time)'))
it('visitor still on the previous day', () => expect(timeDifference('Europe/Madrid', 'America/Los_Angeles', AT)).toBe('9 h ahead of you (22:14 your time)'))
it('US and Europe change clocks on different dates', () =>
  expect(timeDifference('Europe/Madrid', 'America/New_York', new Date('2027-03-20T12:00:00Z'))).toBe('5 h ahead of you (08:00 your time)'))
it('throws on an unknown zone', () => expect(() => timeDifference('Europe/Madrid', 'Not/AZone', AT)).toThrow(RangeError))
```

`experience.test.js`:

```js
const TODAY = new Date('2026-12-16T12:00:00Z')
it.each([
  ['Mar 2026', 'Mar 2026', '1 month'], ['Jul 2026', 'Oct 2026', '4 months'], ['Jan 2024', 'Dec 2025', '2 yrs'],
  ['May 2023', 'May 2024', '1 yr 1 month'], ['Jun 2024', 'Mar 2026', '1 yr 10 months'], ['Nov 2026', undefined, '2 months'],
])('roleLength(%s, %s) is %s', (start, end, expected) => expect(roleLength(start, end, TODAY)).toBe(expected))
it('groups only consecutive entries with the same group', () => {
  const ids = groupRoles([{ id: 'a', group: 'x' }, { id: 'b', group: 'x' }, { id: 'c' }, { id: 'd', group: 'x' }]).map((g) => g.map((e) => e.id))
  expect(ids).toEqual([['a', 'b'], ['c'], ['d']])
})
```

- [ ] **Step 2: Run them to make sure they fail.** Run `npx vitest run src/lib`. Expected: FAIL, because the modules do not exist.
- [ ] **Step 3: Implement `src/lib/time.js`.**
  - `formatTime` uses `Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })`.
  - The offset of a zone at a given moment (minutes ahead of UTC; correct across daylight-saving changes and in half-hour zones):

```js
function offsetMinutes(timeZone, date) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone, hourCycle: 'h23', year: 'numeric', month: '2-digit',
    day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(date).map(({ type, value }) => [type, value]))
  return Math.round((Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second) - date.getTime()) / 60000)
}
```

  - `timeDifference` computes `diff = offsetMinutes(home) - offsetMinutes(visitor)`. If `diff > 0` the visitor sees "ahead of you"; if it is negative, "behind you".
- [ ] **Step 4: Implement `src/lib/experience.js`.**
  - Parse month names `Jan`…`Dec`.
  - Months = `(endYear*12 + endMonth) - (startYear*12 + startMonth) + 1`. When `end` is undefined, use `today`.
  - Word it as `"N yr"` / `"N yrs"` plus `"N month"` / `"N months"`, separated by a space and leaving out a zero part.
- [ ] **Step 5: Run them to make sure they pass.** Run `npx vitest run src/lib`. Expected: all pass.
- [ ] **Step 6: Commit.** Message: `feat: time difference and role length helpers`.

### Task 2: Two pages instead of three

**Files:**
- Modify:
  - `index.html` (becomes the CSM entry), `fde/index.html`, `vite.config.js`, `netlify.toml`, `scripts/make-og.sh`;
  - `src/content/facets.json`, `src/content/profile.json`;
  - `scripts/validate-content.mjs`, `scripts/validate-content.test.js`;
  - `src/App.jsx`, `src/App.test.jsx`, `src/sections.js`;
  - `src/components/Header.jsx`, `src/components/Header.test.jsx`, `src/components/Contact.jsx` (comment only);
  - `src/test/entries.test.js`.
- Create: `src/test/netlify.test.js`
- Delete: `csm/index.html`, `public/og/home.png`, `src/components/FacetDoors.jsx`, `src/components/NowBefore.jsx`

**Interfaces:**
- Produces: `facets.json` has exactly the keys `csm` (`meta.path: "/"`) and `fde`. Each facet has:
  - `crossLink: { text, label, href }`;
  - `profileLinks: string[]`;
  - `projectIds: ["mi-diario-financiero", "airportops", "this-portfolio"]`;
  - `sections: ["pillars", "projects", "experience", "skillsEducation", "contact"]`.
- Produces: `SECTION_ANCHORS` without `doors` or `nowBefore`.

- [ ] **Step 1: Write the failing tests.**
  - `entries.test.js`: `ENTRIES = [{ facet: 'csm', file: 'index.html' }, { facet: 'fde', file: 'fde/index.html' }]`, plus `it('no longer has a /csm/ entry', () => expect(existsSync(new URL('../../csm/index.html', import.meta.url))).toBe(false))`.
  - `netlify.test.js`: reads `netlify.toml` and, for each of `/csm/`, `/csm` and `/csm/*`, expects a block matching `` new RegExp(`from = "${from.replace(/[/*]/g, '\\$&')}"\\s*\\n\\s*to = "/"\\s*\\n\\s*status = 301`) ``.
  - `validate-content.test.js`:
    - the fixture loses `home`;
    - `csm` gets `meta.path: '/'`, `profileLinks: ['linkedin', 'github']` and `crossLink: { text: 'T', label: 'L', href: '/fde/' }`;
    - `fde` gets `profileLinks: ['github']` and `crossLink: { …, href: '/' }`;
    - new cases: `it('rejects a link to /csm/')`, which sets `fde.crossLink.href = '/csm/'` and expects errors; `it('rejects a profile link id that profile.links lacks')`, which sets `profileLinks: ['twitter']` and expects an error containing `twitter`;
    - the old link test uses `/fde` (no slash) as its bad value.
  - `App.test.jsx`:
    - `describe.each(['csm', 'fde'])`;
    - delete `'home links to both track pages'`;
    - add `it('lists all three projects on both pages')`, which counts three links named `/Mi Diario Financiero|AirportOps|This portfolio/` on each page.
  - `Header.test.jsx`: replace both tests with `it('has no track switcher')`: no link named `CSM` or `FDE` for either facet.
- [ ] **Step 2: Run them to make sure they fail.** Run `npm test`. Expected: the entries, netlify, validator, App and Header tests FAIL.
- [ ] **Step 3: Make the change.**
  - Replace `index.html` with the content of `csm/index.html`, then set `canonical` and `og:url` to `https://emiliochacon.dev/`; `og:image` stays `/og/csm.png`.
  - Delete `csm/index.html` and `public/og/home.png`.
  - In `vite.config.js`, set the inputs to `main` and `fde`.
  - In `make-og.sh`, drop the `home` render.
  - In `netlify.toml`, add three 301 redirects to `/`: from `/csm/`, `/csm` and `/csm/*`.
  - In `facets.json`:
    - delete `home`;
    - set `csm.meta.path` to `"/"`;
    - set `sections`, `projectIds`, `profileLinks` and `crossLink` on both facets as in Interfaces and spec §2.2–2.3;
    - `csm.crossLink`: `{ "text": "Looking for a Forward Deployed Engineer?", "label": "See my FDE profile", "href": "/fde/" }`;
    - `fde.crossLink`: `{ "text": "Looking for a Technical Customer Success Manager?", "label": "See my CSM profile", "href": "/" }`.
  - In `profile.json`, delete `sectionTitles.doors` and `sectionTitles.nowBefore`.
  - Validator:
    - `FACETS = ['csm', 'fde']`;
    - `SECTIONS` without `doors` and `nowBefore`;
    - `INTERNAL_LINKS = ['/', '/fde/']`;
    - every `profileLinks` id must be a key of `profile.links`.
  - Delete `FacetDoors` and `NowBefore`, and remove them from `App.jsx`'s map and from `sections.js`.
  - Remove the track switcher from `Header.jsx`.
  - Update the comment in `Contact.jsx` to name `index.html` and `fde/index.html`.
- [ ] **Step 4: Run the full check.** Run `npm run check`. Expected: exit 0.
- [ ] **Step 5: Commit.** Message: `feat: CSM profile on the home page, /csm/ redirects to /`.

### Task 3: White background and the section menu

**Files:**
- Modify:
  - `src/styles/theme.css`, `src/styles/index.css`;
  - `index.html`, `fde/index.html` (`theme-color`);
  - `src/sections.js`;
  - `src/components/ui.jsx` (`ButtonLink`), `src/components/Header.jsx`, `src/components/Hero.jsx` (section id only);
  - `src/App.jsx`, `src/content/profile.json`, `docs/sdlc/design-system.md`;
  - tests: `src/components/Header.test.jsx`, `src/App.test.jsx`, `src/test/entries.test.js`.
- Create: `src/lib/useActiveSection.js`, `src/lib/useActiveSection.test.jsx`

**Interfaces:**
- Consumes: `SECTION_ANCHORS` (Task 2).
- Produces:
  - `SECTION_ANCHORS.hero === 'about'`;
  - `profile.nav = { about, projects, experience, skills, contact }` with the labels `About`, `Projects`, `Experience`, `Skills`, `Contact`;
  - `profile.cta = { primary: 'Get in touch', secondary: 'More about me' }`;
  - `useActiveSection(ids: string[]): string | null`;
  - `Header()`, which takes no props.

- [ ] **Step 1: Write the failing tests.**
  - `Header.test.jsx`:
    - `it('links each menu item to a section of this page')`: the links named About, Projects, Experience, Skills and Contact have the hrefs `#about`, `#projects`, `#experience`, `#skills` and `#contact`;
    - `it('has a Get in touch button to #contact')`;
    - `it('links the name to #about')`;
    - `it('has no link that leaves the page')`: every `a[href]` starts with `#`;
    - `it('marks the section in view')`: with the mocked `IntersectionObserver` and a `<section id="experience">` in the document, firing an intersecting entry gives the Experience link `aria-current="true"`.
  - `useActiveSection.test.jsx`:
    - stub `IntersectionObserver` with a class that records its callback;
    - `it('returns the id of the intersecting section')`;
    - `it('returns null when IntersectionObserver is missing')`, which deletes the global.
  - `App.test.jsx`: `it('every menu link points to a section on the page')` (both facets: each header `href` resolves through `document.querySelector`). The section-order test filters out `SECTION_ANCHORS.hero` instead of `'top'`.
  - `entries.test.js`: `theme-color` is `#FFFFFF`.
- [ ] **Step 2: Run them to make sure they fail.** Run `npm test`. Expected: the new Header, hook, App and entries tests FAIL.
- [ ] **Step 3: Make the change.**
  - Theme:
    - `--color-canvas: #ffffff`;
    - add `--color-surface-subtle: #f6f3ef`;
    - in `index.css`, `html { scroll-padding-top: 6rem }`.
  - `ButtonLink`: `rounded-full`. The secondary variant gets a `border-border` border with ink text, as in the mockup.
  - `useActiveSection`: observe each id's element with `rootMargin: '-45% 0px -50% 0px'`, set the id of the latest intersecting entry, and disconnect on unmount.
  - `Header`:
    - a sticky floating bar: `top-4`, `max-w-5xl`, `rounded-full`, `bg-surface/90` with `backdrop-blur`, `border-border`;
    - name → `#about`;
    - menu `hidden md:flex`, built from `profile.nav` and `SECTION_ANCHORS`, with `aria-current="true"` and an olive underline on the active link;
    - a `ButtonLink` with `cta.primary` to `#contact`.
  - The hero's `<section id>` becomes `SECTION_ANCHORS.hero`.
  - `App` renders `<Header />`.
  - `design-system.md`: white canvas, `surface-subtle`, the floating header, rounded-full buttons.
- [ ] **Step 4: Run the full check.** Run `npm run check`. Expected: exit 0.
- [ ] **Step 5: Commit.** Message: `feat: white background and a section menu in a floating header`.

### Task 4: Hero with the clock line and the facts strip

**Files:**
- Create: `src/components/Clock.jsx`, `src/components/Clock.test.jsx`
- Modify:
  - `src/components/Hero.jsx`, `src/components/Hero.test.jsx`;
  - `src/content/profile.json`, `src/content/facets.json`, `src/content/experience.json`, `src/content/index.test.js`;
  - `scripts/validate-content.mjs`, `scripts/validate-content.test.js`.
- Delete: `src/components/NowCard.jsx`

**Interfaces:**
- Consumes: `formatTime` and `timeDifference` (Task 1); `profile.cta` and `SECTION_ANCHORS` (Task 3).
- Produces: `Clock({ getVisitorZone?: () => string })`. The default reads `Intl.DateTimeFormat().resolvedOptions().timeZone`.

- [ ] **Step 1: Write the failing tests.**
  - `Clock.test.jsx`: use `vi.useFakeTimers()` and `vi.setSystemTime(new Date('2026-12-16T06:14:00Z'))`.
    - `it('shows Madrid time and the difference')`: with `getVisitorZone={() => 'America/New_York'}`, `container.textContent` is `"It's 07:14 in Madrid · 6 h ahead of you (01:14 your time)"`.
    - `it('shows only Madrid time when the visitor zone is unknown')`: zones `'Not/AZone'` and a function that throws both give `"It's 07:14 in Madrid"`.
    - `it('updates on its own')`: after `act(() => vi.advanceTimersByTime(60_000))`, the text contains `07:15`.
    - `it('is not a live region')`: there is no `[aria-live]`.
  - `Hero.test.jsx`:
    - **csm**:
      - the `<h1>` is `IT Customer Success Manager`;
      - the text contains `@ Kinnovis` and `profile.now.about`;
      - the link `Get in touch` points to `#contact`, and `/More about me/` points to `#experience`;
      - every hero `a[href]` starts with `#`;
      - the six fact strings are present: `Based in`, `Madrid, Spain`, `Works`, `Remote · EMEA`, `Languages`, `English C1 · Spanish`;
      - there is no `img`.
    - **fde**:
      - the `<h1>` is `Forward Deployed Engineer`;
      - `I build and debug integrations next to the customer.` is present;
      - there is no `@ Kinnovis`.
  - `index.test.js`: replace the metrics test with `bulletsFor(kinnovisCsm, 'csm')[1]`, which equals the `portfolio-size` metric text.
  - Validator tests:
    - `it('rejects an unknown time zone')`: `profile.timeZone = 'Mars/Base'`, the error contains `timeZone`;
    - `it('rejects an empty facts strip')`: `facts = []`, the error contains `facts`;
    - the fixture gains `timeZone: 'Europe/Madrid'` and one fact.
- [ ] **Step 2: Run them to make sure they fail.** Run `npm test`. Expected: FAIL.
- [ ] **Step 3: Content** (verbatim from spec §2):
  - `profile.json`:
    - `timeZone: "Europe/Madrid"` and `city: "Madrid"`;
    - `facts: [{ "label": "Based in", "value": "Madrid, Spain" }, { "label": "Works", "value": "Remote · EMEA" }, { "label": "Languages", "value": "English C1 · Spanish" }]`;
    - `now.about: "Award-winning self-storage software: one platform for rentals, billing and access control, trusted by facilities across Europe and beyond."`;
    - delete `now.context`.
  - `facets.json` `csm`:
    - `headline: "IT Customer Success Manager"`;
    - `lead: "I take operators from kickoff to go-live and stay with them after: onboarding, data migrations and team training."`;
    - `showEmployer: true`;
    - `metricIds: []`;
    - delete `eyebrow` and `chips`.
  - `facets.json` `fde`:
    - `headline: "Forward Deployed Engineer"`;
    - `subtitle: "I build and debug integrations next to the customer."`;
    - delete `eyebrow` and `chips`;
    - `lead` unchanged.
  - `experience.json`: `{ "metric": "portfolio-size" }` becomes the second bullet of `kinnovis-csm`.
- [ ] **Step 4: Code.**
  - `Clock`:
    - keeps `now` in state and refreshes it every 30 s, clearing the interval on unmount;
    - renders `It's <strong>{formatTime}</strong> in {city}`, plus ` · {timeDifference}` unless reading the zone or computing the difference throws.
  - `Hero`:
    - order: Clock → `<h1>` → employer line (`<span className="text-olive">@</span> {now.company}`) and `now.about` when `showEmployer`, otherwise `subtitle` → lead → buttons → facts `<dl>` (three columns with hairlines, stacked on phones);
    - the photo column appears only with `profile.photo`;
    - the secondary button text is `cta.secondary`, followed by an `ArrowDown` icon (`aria-hidden`).
  - Delete `NowCard`.
  - Validator: `profile.timeZone` must be accepted by `new Intl.DateTimeFormat('en', { timeZone })`, and `profile.facts` must be non-empty.
- [ ] **Step 5: Run the full check.** Run `npm run check`. Expected: exit 0.
- [ ] **Step 6: Commit.** Message: `feat: hero with role title, local-time line and facts strip`.

### Task 5: Experience timeline

**Files:**
- Modify: `src/components/Experience.jsx`, `src/content/experience.json`
- Create: `src/components/Experience.test.jsx`

**Interfaces:**
- Consumes: `roleLength` and `groupRoles` (Task 1), `bulletsFor` (existing).
- Produces: `experience.json` entries with optional `about`, `group` and `skillsLabel`, and without `summary`.

- [ ] **Step 1: Write the failing tests** (`vi.setSystemTime(new Date('2026-12-16T12:00:00Z'))`, `render(<Experience view={getFacet('csm')} />)`; `cards = container.querySelectorAll('ol > li')`):
  - `it('groups the two Kinnovis roles in one card')`: four cards; the `h3`s of the first card are `['IT Customer Success Manager', 'Full Stack Developer & Technical Support']`.
  - `it('puts company and mode under each title')`: the text contains `Kinnovis · Remote · Full-time` and `Kypiq · Remote · Full-time`.
  - `it('shows the two company descriptions')`: both `about` strings from spec §2.4 are present.
  - `it('computes each role length')`: `2 months`, `4 months` (×2), `1 yr 10 months` and `1 yr 1 month`.
  - `it('shows the current role as Present')`: the text `Nov 2026 – Present`.
  - `it('labels the pill bars')`: `Tech stack` ×2 and `Skills` ×3.
  - `it('has no subtitle under the heading')`: `queryByText(/From today/)` is null.
- [ ] **Step 2: Run them to make sure they fail.** Run `npx vitest run src/components/Experience.test.jsx`. Expected: FAIL.
- [ ] **Step 3: Content.**
  - `kinnovis-csm`:
    - `group: "kinnovis"`;
    - `about: "Award-winning self-storage software: rentals, billing and access control in one platform."`;
    - delete `summary`.
  - `kinnovis-dev`:
    - `group: "kinnovis"`, `company: "Kypiq"`;
    - `role: "Full Stack Developer & Technical Support"`;
    - `about: "Self-storage management software that lets operators across Spain rent units 24/7 and run their sites autonomously."`;
    - `skillsLabel: "Tech stack"`.
  - `alicante-futura`: `skillsLabel: "Tech stack"`.
- [ ] **Step 4: Code.** `Experience` renders one `<li>` card per `groupRoles(content.experience)`:
  - the rail and dot sit on the left; the dot is olive when a role in the card has no `end`;
  - each role is a block with:
    - `<h3>` role;
    - `<b>company</b> · mode`;
    - the optional italic `about`;
    - on the right, a date pill `start – end ?? 'Present'` (olive when current, `surface-subtle` otherwise) with `roleLength(start, end, new Date())` under it;
  - then `bulletsFor(entry, view.id)`, with olive dots, and approved metric bullets with a terracotta dot and ink text;
  - then the pill bar (`surface-subtle`, label `skillsLabel ?? 'Skills'`, white pills);
  - on phones, the dates move under the company line.
- [ ] **Step 5: Run the full check.** Run `npm run check`. Expected: exit 0.
- [ ] **Step 6: Commit.** Message: `feat: experience timeline with grouped roles and computed lengths`.

### Task 6: Profile links and footer cross-links

**Files:**
- Modify: `src/components/Contact.jsx`, `src/components/Contact.test.jsx`, `src/components/Footer.jsx`, `src/App.jsx`, `src/App.test.jsx`

**Interfaces:**
- Consumes: `view.profileLinks` and `view.crossLink` (Task 2).
- Produces: `Contact({ view })` and `Footer({ view })`.

- [ ] **Step 1: Write the failing tests.**
  - `App.test.jsx`:
    - `it('fde never links to LinkedIn')`: there is no `a[href*="linkedin.com"]`.
    - `it('links to the other page only from the footer cross-link')`: `[...querySelectorAll('a[href^="/"]')].map(href)` equals `['/']` on `fde` and `['/fde/']` on `csm`.
    - `it('shows the cross-link')`: on `csm`, the link `/See my FDE profile/` has href `/fde/`; on `fde`, `/See my CSM profile/` has href `/`.
    - `it('csm links to LinkedIn and GitHub')`.
  - `Contact.test.jsx`: render `<Contact view={getFacet('csm')} />`, and the error test expects `Something went wrong. Please try again in a moment.`
- [ ] **Step 2: Run them to make sure they fail.** Run `npm test`. Expected: FAIL.
- [ ] **Step 3: Code.**
  - `Contact` and `Footer` render only the profile links listed in `view.profileLinks`. Map `linkedin` → `LinkedInIcon` / "LinkedIn" and `github` → `GitHubIcon` / "GitHub".
  - The new error text is: `Something went wrong. Please try again in a moment.`
  - `Footer` shows `crossLink.text` and a link with `crossLink.label →` to `crossLink.href` (same tab), then ©, the profile links and "How this site is built".
  - `App` passes `view` to `Footer`.
- [ ] **Step 4: Run the full check.** Run `npm run check`. Expected: exit 0.
- [ ] **Step 5: Commit.** Message: `feat: page-specific profile links and footer cross-links`.

### Task 7: Docs and browser check

**Files:**
- Modify: `CLAUDE.md`, `.claude/skills/update-portfolio/SKILL.md`, `README.md`

- [ ] **Step 1: Docs.**
  - Say "two pages: `/` (Technical CSM) and `/fde/`", and note that `/csm/` redirects.
  - The HTML entries are `index.html` and `fde/index.html`.
  - Internal links are `/` and `/fde/`.
  - Describe the new content fields: `facts`, `timeZone`, `now.about`, `crossLink`, `profileLinks`, `showEmployer`, `subtitle`, and experience `about`, `group` and `skillsLabel`.
- [ ] **Step 2: Browser check.** Run `npm run build`, then the `preview` server on port 4173. On `/` and `/fde/`, at 1440px and at 360px:
  - no console errors;
  - `document.documentElement.scrollWidth <= innerWidth`;
  - each menu link lands its section heading below the header;
  - the clock line shows Madrid time;
  - the footer cross-link goes to the other page;
  - `/csm/` (Netlify only) is noted for the deploy preview.
- [ ] **Step 3: Run the full check.** Run `npm run check`. Expected: exit 0.
- [ ] **Step 4: Commit.** Message: `docs: two pages, new content fields`.
