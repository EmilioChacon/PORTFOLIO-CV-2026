# Design system · "Warm Editorial Craft"

Source: the Stitch design in `../00_portfolio/stitch_backend_engineer_editorial_portfolio/`
(`DESIGN.md` + `screen.png`, October 2026). This file is the version this repo implements,
adapted to Tailwind CSS v4 (`@theme`) and corrected for accessibility.

## Personality

Warm editorial minimalism: a white canvas (the white of the Stitch header), olive and terracotta accents, hairline
borders instead of heavy shadows. It should read as measured and precise, not as a template.
Light mode only at launch.

## Tokens

Implemented in `src/styles/theme.css`. Only these tokens are used; the ~50 Material tokens
from the Stitch export are dropped.

```css
@theme {
  /* Surfaces */
  --color-canvas: #FFFFFF;        /* page background (white since spec 002) */
  --color-surface: #FFFFFF;       /* cards, inputs */
  --color-surface-subtle: #F6F3EF;/* pill bars and date pills in the timeline */
  --color-surface-tinted: #F3EFEA;/* recessed panels, secondary hover */
  --color-border: #E6E2DC;        /* hairlines */

  /* Ink */
  --color-ink: #262626;           /* titles, body copy */
  --color-ink-muted: #45483F;     /* secondary text (AA on canvas: 8.8:1) */

  /* Accents */
  --color-olive: #4F5940;         /* primary actions, links, markers (AA: 7:1) */
  --color-olive-deep: #3E4632;    /* primary hover */
  --color-olive-subtle: #EDF0E8;  /* olive chip background */
  --color-terracotta: #BF8975;    /* decoration only: rules, dots, borders */
  --color-terracotta-ink: #815342;/* terracotta text: dates, labels (AA: 6.1:1) */
  --color-terracotta-subtle: #F9EFEA;
  --color-slate: #989CA6;         /* decoration only: dividers, icons, index numerals ≥ 18px */

  /* Type */
  --font-sans: "Inter Variable", ui-sans-serif, system-ui, sans-serif;

  /* Radius */
  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;   /* buttons, inputs, small cards */
  --radius-lg: 1rem;     /* nested media */
  --radius-xl: 1.5rem;   /* project and feature cards */

  /* Shadow (hover and overlays only) */
  --shadow-lift: 0 8px 24px -4px rgb(38 38 38 / 0.06);
}
```

## Typography

One family. **Inter** (variable, self-hosted with `@fontsource-variable/inter`, so there are no
requests to Google). Stitch's `DESIGN.md` names Raleway, but the approved screen and the
Astro build use Inter, and Raleway's default old-style numerals hurt dates and figures.
*(Claude's call; easy to change in one token.)*

| Role | Size / line height | Weight | Tracking | Use |
|---|---|---|---|---|
| display | 56/64 (mobile 36/44) | 600 | -0.02em | Hero headline |
| headline-lg | 36/44 (mobile 28/36) | 600 | -0.015em | Section titles |
| headline-sm | 20/28 | 500 | 0 | Card titles |
| body-lg | 18/30 | 400 | 0.01em | Hero lead |
| body-md | 15/26 | 400 | 0.01em | Body copy |
| body-sm | 13/20 | 400 | 0.015em | Metadata |
| label | 11–12/14–16 | 600 | 0.08–0.1em, uppercase | Eyebrows ("WHAT I BRING"), chips |

## Layout

- Content column max-width `1200px`, centered. Outer margin 48px desktop, 32px tablet,
  20px mobile. Gutters 24px (mobile 16px).
- 8px rhythm. Sections are separated by `3rem` or more, with a hairline rule on the canvas.
- Breakpoints: mobile < 768, tablet 768–1199, desktop ≥ 1200. It must work from 360px.

## Components

| Component | Spec |
|---|---|
| **Header** | floating bar, sticky 1rem from the top, max width 64rem, fully rounded, `surface` at 90% with a blur, 1px `border`. Name (to `#about`). From 768px up: the section menu (the section in view gets an `olive-deep` underline) and a small primary button "Get in touch". Below 768px: two 44px round icon buttons, email (olive, to `#contact`) and menu (white, bordered), which opens a white panel under the bar with the five sections (the one in view on `olive-subtle`) |
| **Primary button** | olive fill, white text, fully rounded, padding `0.75rem 1.5rem` (small: `0.5rem 1rem`); hover `olive-deep` |
| **Secondary button** | transparent, 1px `border`, ink text, fully rounded; hover `surface-tinted` |
| **Editorial link** | olive text with an underline that grows on hover |
| **Chip** | pill, `label` type, padding `0.25rem 0.75rem`. Olive variant (`olive-subtle` / `olive`), terracotta variant (`terracotta-subtle` / `terracotta-ink`), neutral variant (`canvas` / `ink-muted`, `border`) |
| **Card** | `surface`, 1px `border`, `radius-xl`; hover: border to `slate` plus `shadow-lift` (only when the card is a link) |
| **Clock line** | above the hero title: "It's **07:14** in Madrid · 6 h ahead of you (01:14 your time)", `body-md` in `ink-muted` with the time in bold `ink`; computed in the browser, refreshed every 30 s, not a live region |
| **Facts strip** | under the hero buttons: three label/value pairs (`label` type in `terracotta-ink`, value in `ink`) split by hairlines, stacked on phones |
| **Pillar card** | eyebrow "01", title, 2–3 lines of body, optional chips at the bottom |
| **Index row** | list row with a hairline divider: `slate` numeral, semibold title, short description, chips on the right (they stack on mobile) |
| **Timeline** | rail with one dot per card (olive with a ring for the current card, `slate` outline otherwise). A card with several roles at one company opens with a company header: name (`<h3>`), mode, italic one-liner, and a date pill with the total length; its roles use `<h4>` titles and show the company line only for another company. Each role: title, **company** · mode, optional italic one-liner, a date pill on the right (olive when current, `surface-subtle` otherwise) with the computed length under it, bullets with olive dots (approved metrics: terracotta dot, ink text) and a `surface-subtle` pill bar labelled "Tech stack" or "Skills" |
| **Input** | `surface`, 1px `border`, `radius-md`; focus border `olive`, visible focus ring for keyboard users |

Icons: `lucide-react` (already a dependency), 16–20px, `ink-muted` or `olive`.

## Accessibility rules

- Body text and labels use `ink` or `ink-muted`. **`terracotta` and `slate` are never text
  colors under 18px.** Use `terracotta-ink` for terracotta text.
- Every interactive element has a visible `:focus-visible` style.
- One `h1` per page. Section headings in order. Landmarks: `header`, `main`, `footer`.
- Respect `prefers-reduced-motion`; motion is limited to hover transitions.

## Deviations from the Stitch screen

- No photo yet: the hero is a single column until `profile.photo` is set (spec 002, R11).
- No "Download CV" button and no "status: ready for interviews" box (privacy, spec R8).
- The location pill is replaced by the clock line and the facts strip (spec 002).
