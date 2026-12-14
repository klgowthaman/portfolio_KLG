# emblematica — agencia de branding y diseño web con enfoque conceptual en barcelona — Style Reference
> Extracted 2026-12-14 from https://emblematica.agency/esp

**Theme:** light

emblematica — agencia de branding y diseño web con enfoque conceptual en barcelona (emblematica.agency) reads as a light, flat interface built on a single Inter Tight type family doing everything. Structurally it relies on fully-rounded pill shapes as its signature geometry, and surfaces stay flat and separated by whitespace rather than elevation — while brand accent (#ff7db3) carries the interactive energy. Motion is slow and cinematic, averaging 417ms on interactive transitions. Typography runs from 14px up to 93px across 7 steps, and the spacing system sits on a mixed-unit base with 75px container padding.

## Contents

- [At a Glance](#at-a-glance)
- [Tokens — Colors](#tokens-colors)
- [Tokens — Typography](#tokens-typography)
- [Tokens — Spacing & Shapes](#tokens-spacing-shapes)
- [Effects & Treatments](#effects-treatments)
- [Tokens — Motion](#tokens-motion)
- [Design Token System](#design-token-system)
- [Scroll & Reveal Motion](#scroll-reveal-motion)
- [Micro-interactions](#micro-interactions)
- [Components](#components)
- [Component Census](#component-census)
- [Component API Sketch](#component-api-sketch)
- [Starter Components](#starter-components)
- [Do's and Don'ts](#dos-and-donts)
- [Surfaces](#surfaces)
- [Elevation](#elevation)
- [Imagery](#imagery)
- [Assets & Media](#assets-media)
- [Layout](#layout)
- [Grid & Composition](#grid-composition)
- [Signature Devices](#signature-devices)
- [Content & Copy](#content-copy)
- [Accessibility Profile](#accessibility-profile)
- [Responsive](#responsive)
- [Responsive Behaviour](#responsive-behaviour)
- [Agent Prompt Guide](#agent-prompt-guide)
- [Quick Start](#quick-start)
- [Rebuild Checklist](#rebuild-checklist)
- [Extraction Coverage](#extraction-coverage)
- [Known Gaps](#known-gaps)

## At a Glance

The decisions that define this design. Everything below expands on these.

| Aspect | Value |
|--------|-------|
| Theme | light, spacious density |
| Core colors | canvas `#dadada`, surface `#000000`, text `#323232` (9.2:1), accent `#ff7db3` |
| Display type | Inter Tight 800, 93px / 0.9, -0.37px tracking |
| Body type | Inter Tight 800, 14px / 1.03 |
| Corner radius | 12.8819px cards, 16.5625px cards, 24px, 25.7639px, pills (9999px) |
| Spacing | 1320px container, 75px card padding |
| Elevation | 2 shadow tiers, most used `rgba(14, 12, 13, 0.3) 0px 32px 80px 0px` |
| Motion | 260ms default with `linear`, honours reduced motion |
| Breakpoints | 480px, 640px, 901px, 960px, 1024px, 1200px |

## Tokens — Colors

| Name | Value | Token | Role |
|------|-------|-------|------|
| Canvas | `#dadada` | `--color-bg-canvas` | Page background — the base layer every other surface floats on · 41.09% of usage |
| Primary Text | `#323232` | `--color-text-primary` | Primary copy, headings, high-emphasis UI labels — 9.2:1 against canvas · 39.27% of usage |
| Secondary Text | `#0e0c0d` | `--color-text-secondary` | Supporting copy and descriptions — 13.9:1 against canvas · 9.75% of usage |
| Muted Text | `#08080a` | `--color-text-muted` | Captions, placeholders, low-emphasis meta — 14.3:1 against canvas · 3.38% of usage |
| Inverse Text | `#fbfbfb` | `--color-text-inverse` | Copy on dark / inverse bands (footer, dark hero) — not for use on the canvas · 2.47% of usage |
| Brand Accent | `#ff7db3` | `--color-accent` | Primary interactive color — buttons, links, key fills carry the brand energy · 0.52% of usage |
| Surface | `#000000` | `--color-bg-surface` | Elevated container fill — cards, nav bars, panels sitting on the canvas · 0.65% of usage |
| Gray Mid | `#bdbdbd` | `--color-gray-mid` | Supporting text or icon color · 0.78% of usage |
| Gray Dark | `#4f4944` | `--color-gray-dark` | Supporting surface / fill color · 0.65% of usage |
| Gray Light | `#f2f2f2` | `--color-gray-light` | Supporting text or icon color · 0.39% of usage |
| Red Mid | `#ff5490` | `--color-red-mid` | Supporting surface / fill color · 0.39% of usage |
| Gray Near-black | `#0e0c0d0f` | `--color-gray-deep` | Supporting surface / fill color · 0.26% of usage |

## Tokens — Typography

### Inter Tight — display+body family
- **Weights:** 500, 600, 700, 800
- **Sizes:** 93px, 67px, 66.5px, 64.5px, 53.5px, 30px, 26px, 16px
- **Role:** Workhorse family — used for both display headlines and body/UI text across weights 500/600/700/800.

### Type Scale

| Role | Size | Line Height | Letter Spacing | Weight | Family |
|------|------|-------------|----------------|--------|--------|
| display | 93px | 0.9 | -0.37px | 800 | Inter Tight |
| heading-xl | 67px | 1.05 | — | 500 | Inter Tight |
| heading-lg | 65px | 1.02 | -1.93px | 500 | Inter Tight |
| heading | 54px | 0.92 | — | 700 | Inter Tight |
| heading-sm | 30px | 1.12 | — | 700 | Inter Tight |
| subheading | 16px | 1.07 | — | 800 | Inter Tight |
| body | 14px | 1.03 | — | 800 | Inter Tight |

## Tokens — Spacing & Shapes

**Density:** spacious

### Border Radius

| Context | Value | Usage |
|---------|-------|-------|
| card | 12.8819px | 10 elements |
| button | pill (fully rounded, 999px) | 8 elements |
| other | 24px | 4 elements |
| tag | pill (fully rounded, 999px) | 1 elements |

### Shadows

| Name | Value | Token |
|------|-------|-------|
| sm | `rgba(14, 12, 13, 0.3) 0px 32px 80px 0px` | `--shadow-sm` |
| md | `rgba(14, 12, 13, 0.12) 0px 29.4444px 73.6111px 0px, rgba(255, 255, 255, 0.45) 0px 0.920139px 0px 0px inset` | `--shadow-md` |

### Layout

- **Page max-width:** 1320px
- **Section gap:** not detected
- **Card padding:** 75px
- **Element gap:** 22px
- **Spacing base unit:** mixed / irregular

## Effects & Treatments

- **Glassmorphism:** `backdrop-filter: blur(6px)` (2 surfaces) — frosted translucent panels
- **Masks & shapes:** 0 masked elements, 1 clip-paths
- **Filters:** 16 filtered elements

## Tokens — Motion

### Duration scale

| Token | Value | Use |
|-------|-------|-----|
| `--duration-instant` | 45ms | press feedback, micro state changes (1 observed) |
| `--duration-fast` | 180ms | hover/color transitions (1 observed) |
| `--duration-base` | 260ms | default UI transitions (3 observed) |
| `--duration-moderate` | 540ms | panels, accordions, toasts (1 observed) |
| `--duration-slow` | 980ms | hero reveals, page-level (2 observed) |

### Easing

| Token | Value | Character |
|-------|-------|-----------|
| `--ease-custom-1` | `linear` | used 372× |
| `--ease-custom-2` | `ease` | used 12× |
| `--ease-custom-3` | `cubic-bezier(0.16, 1.00, 0.30, 1.00)` | used 10× |
| `--ease-custom-4` | `cubic-bezier(0.22, 1.00, 0.36, 1.00)` | used 9× |

### Animation recipes (paste-ready)

```css
/* transition: opacity — trigger: state change; 260ms ease; target: div#hoverBadge.hover-badge */
/* animation: opacity — trigger: scroll; 180ms ease; target: p.caption */
/* animation: transform — trigger: scroll; 980ms cubic-bezier(0.16, 1, 0.3, 1); target: div.sprite */
```

**Reduced motion:** the site defines `prefers-reduced-motion` overrides — replicate them.

## Design Token System

**Naming fingerprint:** bespoke — these 5 custom properties match no framework convention (Tailwind, shadcn/ui, MUI, Chakra, Bootstrap, Ant, Mantine, Material 3 and Open Props were all tested), and read as hand-authored: `--acid`, `--ink`, `--paper`, `--u`, `--white`.

**Scopes captured:** `:root` → light (5 vars).

### Variable groups

| Group | Kind | Count | Examples |
|---|---|---|---|
| `(ungrouped)` | mixed | 5 | `--acid: #d5ff69` `--ink: #0e0c0d` |

**Tokenised coverage:** 54% of the page's most-used colours resolve to a variable — the system is half-tokenised: the core palette resolves to variables but accents are still hard-coded.

### Paste-ready token block

```css
:root {
  /* color */
  --ink: #0e0c0d;
  --white: #fbfbfb;
  --acid: #d5ff69;
  --paper: #dadada;
  /* size */
  --u: min(0.0694444444vw, 0.1315789474dvh);
}
```

**Caveats:** 33 component/width-scoped var blocks skipped

## Scroll & Reveal Motion

The page reveals content as it scrolls. Measured over a full end-to-end scroll pass:

- **fade in** — 4 elements (80% of 5 reveals)
- **scale in** — 1 element (20% of 5 reveals)

### Reveal inventory

| Animation | Properties | Duration | Easing | Target |
|---|---|---|---|---|
| `opacity` | `opacity` | 180ms | `ease` | `p.caption` ×3 |
| `opacity` | `opacity` | 260ms | `ease` | `div#hoverBadge.hover-ba…` ×1 |
| `transform` | `transform` | 980ms | `cubic-bezier(0.16, 1, 0.3…` | `div.sprite` ×1 |

### Paste-ready reveal CSS

```css
.reveal {
  opacity: 0;
}
.reveal.is-visible {
  animation: opacity 180ms ease both;
}

@media (prefers-reduced-motion: reduce) {
  .reveal, .reveal.is-visible { animation: none; opacity: 1; }
}
```

### How to wire it

- Observe with a single `IntersectionObserver` at `threshold: 0.15` and `rootMargin: "0px 0px -10% 0px"`, add `is-visible`, then `unobserve` — every measured reveal fired once on entry, none replayed on scroll-back.
- The page already declares `prefers-reduced-motion` overrides — ship the guard above; without it the rebuild is less accessible than the original.

## Micro-interactions

### Declared transitions

| Properties | Duration | Easing | Applies to |
|------------|----------|--------|------------|
| `color` | 45ms | `linear` | element (372 elements) |
| `filter` | 260ms | `ease` | element (9 elements) |
| `transform` | 540ms | `cubic-bezier(0.22, 1, 0.36, 1)` | element (9 elements) |
| `transform` | 980ms | `cubic-bezier(0.16, 1, 0.3, 1)` | element (9 elements) |
| `opacity` | 260ms | `ease` | element |

### Hover states (from live stylesheets)

- `.method-hotspot:hover` (3 elements) → color: rgb(246, 241, 234)
- `.about-link:hover` (1 elements) → color: rgb(255, 84, 144); text-decoration-color: rgb(255, 84, 144)
- `.menu-primary a:hover` (8 elements) → color: rgb(255, 125, 179)
- `.menu-primary a.menu-primary-accent:hover` (1 elements) → color: var(--acid)
- `.menu-footer a:hover` (4 elements) → color: rgb(255, 125, 179)
- `.brief-pill:hover` (1 elements) → background-color: rgb(255, 84, 144)
- `.coming-soon-close:hover` (1 elements) → background-color: rgba(255, 255, 255, 0.18)
- `.coming-soon-ok:hover` (1 elements) → background-color: rgb(213, 255, 105); transform: translateY(-1px)

### Interaction patterns

- **Sticky regions:** 8 sticky elements (headers or section rails)
- **Hover language:** predominantly *tint* (100% of 14 hover rules)
- **Cursor language:** pointer, auto

## Components

### Ghost / outline button
**Role:** primary action

#00000000 background, #323232 text, border-radius 0px, padding 0px 7px, Inter Tight 500 66px. Transitions: color 0.22s.

### Ghost / outline button
**Role:** secondary variant (2 instances)

#00000000 background, #fbfbfb text, border-radius 50%, padding 1px 6px, Inter Tight 800 26px. Transitions: background 0.16s.

### Filled #fbfbfb button
**Role:** secondary variant (2 instances)

#fbfbfb background, #0e0c0d text, border-radius 999px, padding 0px 32px, Inter Tight 700 14px. Transitions: background-color, transform 0.18s, 0.16s.

### Card — `.service-card-media` (5 instances)

#4f4944 background, border-radius 12.8819px, padding 0px 0px, no shadow.

### Card — `.t-video-lazyload` (5 instances)

#000000 background, border-radius 0px, padding 0px 0px, no shadow.

### Text link (5 instances)

#0e0c0d text, no underline by default, Inter Tight 800 13px. Hover transition: transform, opacity 0.42s, 0.22s.

### Heading stack

| Level | Sample | Font | Size | Line Height | Tracking |
|-------|--------|------|------|-------------|----------|
| H2 | Creaciónde marca | Inter Tight 700 | 53px | 49.0986px | normal |

## Component Census

Additional UI inventory detected on the page, with a measured exemplar per category:

| Component | Count | Measured exemplar |
|-----------|-------|-------------------|
| Accordions / disclosures | 1 | bg rgb(251, 251, 251) · radius 999px · pad 0px 10px |
| Badges / chips | 4 | bg rgb(251, 251, 251) · radius 50% · pad 17px 17px |

## Component API Sketch

### Props, from the measured variants

```ts
// Every union member below was measured on this page. Nothing is invented.
type ButtonVariant = 'ghost' | 'secondary';
type ButtonSize = 'sm' | 'md' | 'lg';  // measured padding: 0px 7px / 0px 32px / 1px 6px

interface ButtonProps {
  variant?: ButtonVariant;   // "ghost" is the default — 3 instances
  size?: ButtonSize;
  children: React.ReactNode;
}

type CardVariant = 'service-card-media' | 't-video-lazyload';
interface CardProps {
  variant?: CardVariant;
  children: React.ReactNode;
}
```

### React + Tailwind, using the measured values

```jsx
// Primary button — measured: #00000000 fill, #323232 text, 0px radius, 0px 7px padding, Inter Tight 500 66px
export function Button({ children, ...props }) {
  return (
    <button
      className="inline-flex items-center justify-center font-medium text-[66px] rounded-none px-[7px] py-0 bg-[#00000000] text-[#323232] transition-colors duration-[45ms] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00000000]"
      {...props}
    >
      {children}
    </button>
  );
}

// Card — measured: #4f4944 surface, 13px radius, 0px 0px padding, flat, 5 instances
export function Card({ children }) {
  return <div className="bg-[#4f4944] rounded-[13px] px-0 py-0">{children}</div>;
}
```

_Arbitrary values (`px-[18px]`, `bg-[#4f46e5]`) appear wherever the measured number has no Tailwind scale token — that is deliberate; rounding them to the nearest token changes the design._

## Starter Components

Working React + Tailwind v4 components built from the measured values — the same numbers as the tables above, already wired to the `@theme` tokens in Quick Start. Hover, focus and active classes come from the Component State Matrix. Start here instead of from a blank file.

```tsx
// Starter components generated by DesignMD from https://emblematica.agency/esp on 2026-12-14.
// Every value below was measured on the page. Needs the Tailwind v4 @theme block from design.md.
import * as React from 'react';

const cx = (...parts: unknown[]) => parts.filter(Boolean).join(' ');

/* ---------------------------------------------------------------- Button */
type ButtonVariant = 'secondary' | 'ghost';

const buttonBase = 'inline-flex items-center justify-center gap-2 whitespace-nowrap font-display text-body font-bold rounded-full px-8 py-0 transition duration-180 ease-custom-1 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none';

const buttonVariants: Record<ButtonVariant, string> = {
  secondary: 'bg-text-inverse text-text-secondary',  // measured on “Entendido”
  ghost: 'text-text-primary',  // measured on “visión del proyecto”
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export function Button({ variant = 'secondary', className, ...props }: ButtonProps) {
  return <button className={cx(buttonBase, buttonVariants[variant], className)} {...props} />;
}

/* ------------------------------------------------------------------ Card */
const cardBase = 'bg-gray-dark rounded-[13px] p-0';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
}

export function Card({ className, ...props }: CardProps) {
  return <div className={cx(cardBase, className)} {...props} />;
}

/* -------------------------------------------------------------- TextLink */
export function TextLink({ className, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={cx('text-text-secondary font-extrabold no-underline hover:underline underline-offset-4 transition-colors', className)} {...props} />;
}

/* ------------------------------------------------------- Layout */
export function Container({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('mx-auto w-full max-w-[1320px] px-6', className)} {...props} />;
}

/* --------------------------------------------------------------- Heading */
const headingSizes = {
  1: 'text-display font-extrabold',
  2: 'text-heading-xl font-medium',
  3: 'text-heading-lg font-medium',
  4: 'text-heading font-bold',
} as const;

export function Heading({ level = 1, className, ...props }: React.HTMLAttributes<HTMLHeadingElement> & { level?: 1 | 2 | 3 | 4 }) {
  const Tag = (["h1","h2","h3","h4"] as const)[level - 1];
  return <Tag className={cx('font-display text-balance', headingSizes[level], className)} {...props} />;
}
```

## Do's and Don'ts

### Do
- Use `#dadada` as the canvas and build every surface from the token table above — never invent intermediate grays
- Use #ff7db3 exclusively for interactive moments (buttons, links, key fills) — it is the energy of the system
- Use fully-rounded (pill, 9999px) radii for buttons and tags
- Default interactive transitions to 260ms with the extracted easing tokens

### Don't
- Do not introduce colors outside the 12-token palette extracted above
- Do not add springy/bounce motion — the source uses the timing functions listed under Tokens — Motion
- Do not stack multiple shadows — keep elevation minimal and let whitespace separate content

## Surfaces

| Level | Name | Value | Purpose |
|-------|------|-------|---------|
| 0 | Canvas | `#dadada` | Page background — the base layer |
| 1 | Surface | `#000000` | Cards, nav bars, panels floating on the canvas |
| 2 | Accent fill | `#ff7db3` | Filled CTAs, highlight containers, brand moments |

## Elevation

- **Low:** `rgba(14, 12, 13, 0.3) 0px 32px 80px 0px` (2 uses)
- **Mid:** `rgba(14, 12, 13, 0.12) 0px 29.4444px 73.6111px 0px, rgba(255, 255, 255, 0.45) 0px 0.920139px 0px 0px inset` (1 uses)

## Imagery

86 raster images and 0 inline SVGs were found. Dominant aspect ratios: 1:1, 1.78:1, 1.77:1, 0.77:1. Photography or rendered imagery carries the visual weight.

## Assets & Media

**Image pipeline:** 0 images.

The resolved fallback stacks — copy them verbatim; the fallbacks are what the page shows before the webfont lands:

```css
--font-body: "Inter Tight", Arial, Helvetica, sans-serif;
--font-heading: "Inter Tight", Arial, Helvetica, sans-serif;
```

_Headings and body share one family — the hierarchy is carried by weight and size alone._

**Font delivery:** unknown. 6 faces registered, 3 actually loaded and 3 never used — do not ship the dead weights.

**Brand marks:** apple-touch-icon present.

### Rich media

- **Video:** 5 elements and muted on loop, no visible controls, 5 with a poster frame; sample renders 419×416px with `object-fit: cover`.

_Asset notes: image inventory stopped at 0 of 86 images (time budget) · background-image scan skipped (time budget) · icon profiling skipped (time budget)._

## Layout

Content is centered in a ~1320px max-width container. Cards use ~75px padding. The hero heading is center-aligned.

## Grid & Composition

_Measurement notes: geometry: time budget hit while collecting section bands · geometry: no section-sized bands found on this page · geometry: time budget hit — per-section palettes and page grids omitted._

## Signature Devices

These patterns define the site's identity — repeat them across every new page:

1. **The Pill Button Language** — every interactive element is fully rounded (9999px radius) — buttons, tags, inputs and badges share one geometry
2. **The Few-Accent Palette** — the entire interactive vocabulary runs on #ff7db3, #ff5490 — restraint is the system; adding more hues breaks it
3. **Card-on-Canvas Contrast** — #000000 surfaces float on a #dadada canvas — separation comes from background contrast, not shadows

## Content & Copy

### Navigation copy

- **Items:** "Envía un brief" → `[redacted]`
- **Actions:** "En" (primary)
- **Shape:** logo reads "Emblematica" and is an image/SVG, right alignment, a mobile menu button exists

### Voice & tone

- **Heading case:** sentence case — 100 sentence, 0 title, 0 upper across 100 headings. Match the dominant one exactly; mixing reads as a different brand.
- **Heading length:** 22 words on average over 1 headings — long; headings carry a whole idea.
- **Questions:** 0% of headlines are questions — every heading is a statement.
- **Reading level:** dense — 27.5 words per sentence, 4.3 letters per word.
- **Jargon:** low (0% of words).
- **Signature phrases:** "las empresas" ×2 — repeat them; they are the vocabulary of the brand.

**Document metadata:** title "emblematica — agencia de branding y diseño web con enfoque conceptual en barcelona"; description "emblematica es una agencia de diseño con enfoque conceptual en Barcelona que crea identidades de marca y webs para ayudar a las empresas a …"; heading hierarchy H1 ×1 · H2 ×0 · H3 ×0.

## Accessibility Profile

- **Contrast discipline:** 54% of measured text usage clears WCAG AA (4.5:1)
- **Focus design:** 12 :focus rules in stylesheets
- **Reduced motion:** `prefers-reduced-motion` overrides present
- **Semantics:** 5 landmarks · 49 ARIA-carrying elements · 100% of images have alt text

## Responsive

Breakpoints declared in stylesheets: `480px`, `640px`, `900px`, `901px`, `960px`, `1024px`, `1200px`.

Current viewport analyzed at 1325×961 (desktop-scale view).

## Responsive Behaviour

**Strategy:** desktop-first (`max-width` queries strip down) — 2 min-width rules, 95 max-width rules.

**Ladder:** the 5 breakpoints match no standard scale — they are custom to this site.

### Breakpoint matrix

| Tier | Query | Layout | Spacing | Type | Hidden / shown |
|---|---|---|---|---|---|
| <sm | `≤480px` | — | padding-top 75px | — | — |
| <lg | `≤900px` | 1 col | column-gap 4px | font-size 13px | −5 |
| lg | `≥901px` | display block | — | — | — |
| <lg | `≤960px` | max-width 640px | space -100% | — | — |
| <xl | `≤1200px` | max-width 960px | padding-bottom 0px | — | — |

Across the 5 stops the ladder rewrites 232 declarations in 97 rules, the heaviest being `<lg` at 160. Nothing else moves — anything not in the matrix above holds at every width.

### Mobile adaptation

- **Grid collapse:** 2 grids drop to a single column.
- **Spacing:** shifts -100% at mobile widths — padding and gaps shrink by roughly that much, not to an arbitrary smaller value.
- **Visibility:** 5 selectors hidden and 0 revealed by width (other).

### Modern CSS in play

- **Dynamic viewport units** (`dvh`/`svh`/`lvh`) are used — mobile browser chrome is accounted for; `100vh` is not a valid substitute.
- **`prefers-reduced-motion`** is honoured by the page itself — replicate the override, do not drop it.
- A **print** stylesheet exists.
- **Feature queries:** `(prefers-reduced-motion: reduce)` · `print` — progressive enhancement is deliberate here.

**Fluid type:** sizes interpolate with `clamp()` / viewport units rather than stepping at breakpoints — copy the real expressions:

```css
font-size: clamp(24px, 7.4vw, 34px);
font-size: clamp(34px, 11vw, 52px);
```

_Caveats: 2 declared breakpoint values had no capturable declarations (cross-origin or nested stylesheets). No measured geometry was available, so "before" values come only from adjacent media queries._

## Agent Prompt Guide

**Quick Color Reference**
- canvas: #dadada
- primary text: #323232
- secondary text: #0e0c0d
- muted text: #08080a
- inverse text: #fbfbfb
- brand accent: #ff7db3
- surface: #000000
- gray mid: #bdbdbd

**Example Component Prompts**

1. Create the primary button: #00000000 background, #323232 text, border-radius 0px, padding 0px 7px, font Inter Tight 500 66px. On hover, transition color 0.22s.
2. Create a card: #4f4944 background, border-radius 12.8819px, padding 0px 0px, no shadow.
3. Create the display heading: Inter Tight weight 800, 93px, line-height 0.9, letter-spacing -0.37px, #323232 on #dadada.

## Quick Start

### CSS Custom Properties

```css
:root {
  /* Colors */
  --color-bg-canvas: #dadada;
  --color-text-primary: #323232;
  --color-text-secondary: #0e0c0d;
  --color-text-muted: #08080a;
  --color-text-inverse: #fbfbfb;
  --color-accent: #ff7db3;
  --color-bg-surface: #000000;
  --color-gray-mid: #bdbdbd;
  --color-gray-dark: #4f4944;
  --color-gray-light: #f2f2f2;
  --color-red-mid: #ff5490;
  --color-gray-deep: #0e0c0d0f;

  /* Typography — Font Families (by role) */
  --font-display: "Inter Tight", Arial, Helvetica, sans-serif;
  --font-body: "Inter Tight", Arial, Helvetica, sans-serif;

  /* Typography — Scale */
  --text-display: 93px;
  --leading-display: 0.9;
  --tracking-display: -0.37px;
  --text-heading-xl: 67px;
  --leading-heading-xl: 1.05;
  --text-heading-lg: 65px;
  --leading-heading-lg: 1.02;
  --tracking-heading-lg: -1.93px;
  --text-heading: 54px;
  --leading-heading: 0.92;
  --text-heading-sm: 30px;
  --leading-heading-sm: 1.12;
  --text-subheading: 16px;
  --leading-subheading: 1.07;
  --text-body: 14px;
  --leading-body: 1.03;

  /* Layout */
  --page-max-width: 1320px;
  --card-padding: 75px;
  --element-gap: 22px;

  /* Border Radius */
  --radius-sm: 12.8819px; /* card */
  --radius-md: 16.5625px; /* card */
  --radius-lg: 24px;
  --radius-xl: 25.7639px;
  --radius-full: 9999px; /* pills */

  /* Shadows */
  --shadow-sm: rgba(14, 12, 13, 0.3) 0px 32px 80px 0px;
  --shadow-md: rgba(14, 12, 13, 0.12) 0px 29.4444px 73.6111px 0px, rgba(255, 255, 255, 0.45) 0px 0.920139px 0px 0px inset;

  /* Motion */
  --duration-instant: 45ms;
  --duration-fast: 180ms;
  --duration-base: 260ms;
  --duration-moderate: 540ms;
  --duration-slow: 980ms;
  --ease-custom-1: linear;
  --ease-custom-2: ease;
  --ease-custom-3: cubic-bezier(0.16, 1.00, 0.30, 1.00);
  --ease-custom-4: cubic-bezier(0.22, 1.00, 0.36, 1.00);

  /* Iconography */
}
```

### Tailwind v4

```css
@import "tailwindcss";

@theme {
  /* Colors → bg-*, text-*, border-* */
  --color-bg-canvas: #dadada;
  --color-text-primary: #323232;
  --color-text-secondary: #0e0c0d;
  --color-text-muted: #08080a;
  --color-text-inverse: #fbfbfb;
  --color-accent: #ff7db3;
  --color-bg-surface: #000000;
  --color-gray-mid: #bdbdbd;
  --color-gray-dark: #4f4944;
  --color-gray-light: #f2f2f2;
  --color-red-mid: #ff5490;
  --color-gray-deep: #0e0c0d0f;

  /* Fonts → font-display, font-body, font-mono */
  --font-display: "Inter Tight", Arial, Helvetica, sans-serif;
  --font-body: "Inter Tight", Arial, Helvetica, sans-serif;

  /* Type scale → text-display, text-body, … */
  --text-display: 93px;
  --text-display--line-height: 0.9;
  --text-display--letter-spacing: -0.37px;
  --text-display--font-weight: 800;
  --text-heading-xl: 67px;
  --text-heading-xl--line-height: 1.05;
  --text-heading-xl--font-weight: 500;
  --text-heading-lg: 65px;
  --text-heading-lg--line-height: 1.02;
  --text-heading-lg--letter-spacing: -1.93px;
  --text-heading-lg--font-weight: 500;
  --text-heading: 54px;
  --text-heading--line-height: 0.92;
  --text-heading--font-weight: 700;
  --text-heading-sm: 30px;
  --text-heading-sm--line-height: 1.12;
  --text-heading-sm--font-weight: 700;
  --text-subheading: 16px;
  --text-subheading--line-height: 1.07;
  --text-subheading--font-weight: 800;
  --text-body: 14px;
  --text-body--line-height: 1.03;
  --text-body--font-weight: 800;

  /* Radius → rounded-* */
  --radius-sm: 12.8819px;
  --radius-md: 16.5625px;
  --radius-lg: 24px;
  --radius-xl: 25.7639px;
  --radius-full: 9999px;

  /* Shadows → shadow-* */
  --shadow-sm: rgba(14, 12, 13, 0.3) 0px 32px 80px 0px;
  --shadow-md: rgba(14, 12, 13, 0.12) 0px 29.4444px 73.6111px 0px, rgba(255, 255, 255, 0.45) 0px 0.920139px 0px 0px inset;

  /* Easing → ease-* */
  --ease-custom-1: linear;
  --ease-custom-2: ease;
  --ease-custom-3: cubic-bezier(0.16, 1.00, 0.30, 1.00);
  --ease-custom-4: cubic-bezier(0.22, 1.00, 0.36, 1.00);

  /* Breakpoints → sm:, md:, lg:, … (measured from the source) */
  --breakpoint-sm: 480px;
  --breakpoint-md: 640px;
  --breakpoint-lg: 901px;
  --breakpoint-xl: 960px;
  --breakpoint-2xl: 1024px;
}

/* Durations have no Tailwind namespace — use as duration-(--duration-base) */
:root {
  --duration-instant: 45ms;
  --duration-fast: 180ms;
  --duration-base: 260ms;
  --duration-moderate: 540ms;
  --duration-slow: 980ms;
}
```

## Rebuild Checklist

Build in this order. Every item carries the measured numbers it needs — nothing here requires going back to the page.

- [ ] Paste the `:root` block from **Design Token System** — 5 custom properties across 1 naming groups. Nothing below should hard-code a value that exists there.
- [ ] Set the type scale: 93 / 67 / 65 / 54 / 30 / 16 / 14px over 7 steps, Inter Tight.
- [ ] Set the spacing scale: 2 / 6 / 9 / 11 / 20 / 22 / 52 / 75px (no single base unit — the values are the system).
- [ ] Set the radius scale: 13px (card), 17px (card), 24px (other), 26px (other), pill (button).
- [ ] Define 2 elevation steps, lightest first: `rgba(14, 12, 13, 0.3) 0px 32px 80px 0px`, `rgba(14, 12, 13, 0.12) 0px 29.4444px 73.611…`.
- [ ] Build the shell: a 1320px max-width centred container.
- [ ] Paint the canvas `#dadada` and set the body text colour from the palette — this is a light page.
- [ ] Build the header: 35px tall, z-index 70.
- [ ] Fill the nav with the real labels: "Envía un brief" plus "En" on the right.
- [ ] Build the primary button: `#00000000` on `#323232` text, 0px radius, 0px 7px padding, Inter Tight 500 66px — 3 instances on the page.
- [ ] Build the secondary button: `#00000000` fill, 50% radius, 1px 6px padding, `#fbfbfb` text.
- [ ] Build the card: `#4f4944` surface, 12.8819px radius, 0px 0px padding, no border, flat — 5 instances.
- [ ] Set the transition recipe: instant 45ms, fast 180ms, base 260ms, easing `linear`.
- [ ] Wire the scroll reveal: `opacity` on opacity over 180ms, fired once by IntersectionObserver.
- [ ] Add the breakpoint ladder: ≤480px / ≤900px / ≥901px / ≤960px / ≤1200px, desktop-first.
- [ ] At mobile widths: drop 2 grids to one column; shift spacing -100%.
- [ ] Accessibility polish before shipping: 54% of text already clears 4.5:1 — fix the remainder rather than copying it; there is no skip link — add one.

## Extraction Coverage

What was actually measured, and where the measurement stops. Read this before trusting a number above.

- **Scan:** 1138 elements styled · viewport 1325×961px · elapsed 66530ms.
- **Deep pass:** mode `full`, 3 scroll passes over 40 planned steps of 769px.
- **Page:** 46322px tall (48.2 viewports).
- **Lazy loading:** DOM went 1294 → 1294 nodes.
- **Bands sampled:** 12 viewport-height slices — they do not cover the whole page.
- **Stylesheets:** 14 read, 2 blocked by CORS, 2 recovered by refetch — rules in the blocked sheets are invisible to every section above.
- **States & overlays:** 0 hidden surfaces revealed and measured; 0 component archetypes resolved.
- **Inventory:** 0 sections · 0 grid containers · 0 stacking layers · 0 images, 0 font faces · 0 copy bands · 5 custom properties · 5 breakpoints analysed.

### Limits reached during the scan

- scroll pass stopped at step 3 of 40 (time budget)
- section density sampling stopped early (time budget)
- stylesheet index stopped at sheet 0 of 16 (time budget)
- stylesheet index truncated at 0 state rules
- tap-target sweep stopped at 0 of 31 (time budget)
- geometry: time budget hit while collecting section bands
- geometry: time budget hit — per-section palettes and page grids omitted
- geometry: time budget hit — z-index layer stack omitted

## Known Gaps

- geometry: time budget hit while collecting section bands
- geometry: no section-sized bands found on this page
- geometry: time budget hit — per-section palettes and page grids omitted
- geometry: time budget hit — z-index layer stack omitted
- geometry: time budget hit — offset/asymmetry sweep omitted
- assets: image inventory stopped at 0 of 86 images (time budget)
- assets: background-image scan skipped (time budget)
- assets: icon profiling skipped (time budget)
- assets: @font-face harvest stopped early (time budget)
- assets: 2 cross-origin stylesheets could not be read for @font-face rules
