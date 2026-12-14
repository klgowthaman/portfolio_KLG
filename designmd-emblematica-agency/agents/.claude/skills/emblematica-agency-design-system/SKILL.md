---
name: emblematica-agency-design-system
description: Apply the emblematica.agency design system measured by DesignMD — exact colors, typography, spacing, radii, shadows, motion and component recipes. Use when building, styling or reviewing UI that should match emblematica.agency.
---

# emblematica.agency design system

Measured from https://emblematica.agency/esp by DesignMD on 2026-12-14. Use these exact values — do not round, approximate or invent new ones. When something is not covered here, extend the closest existing token instead of adding a new color, size or radius.

## Colors

| Token | Value | Use |
|-------|-------|-----|
| `--color-bg-canvas` | `#dadada` | Canvas — Page background |
| `--color-text-primary` | `#323232` | Primary Text — Primary copy, headings, high-emphasis UI labels |
| `--color-text-secondary` | `#0e0c0d` | Secondary Text — Supporting copy and descriptions |
| `--color-text-muted` | `#08080a` | Muted Text — Captions, placeholders, low-emphasis meta |
| `--color-text-inverse` | `#fbfbfb` | Inverse Text — Copy on dark / inverse bands (footer, dark hero) |
| `--color-accent` | `#ff7db3` | Brand Accent — Primary interactive color |
| `--color-bg-surface` | `#000000` | Surface — Elevated container fill |
| `--color-gray-mid` | `#bdbdbd` | Gray Mid — Supporting text or icon color |
| `--color-gray-dark` | `#4f4944` | Gray Dark — Supporting surface / fill color |
| `--color-gray-light` | `#f2f2f2` | Gray Light — Supporting text or icon color |
| `--color-red-mid` | `#ff5490` | Red Mid — Supporting surface / fill color |
| `--color-gray-deep` | `#0e0c0d0f` | Gray Near-black — Supporting surface / fill color |

## Typography

- **Display:** Inter Tight — `"Inter Tight", Arial, Helvetica, sans-serif`
- **Body:** Inter Tight — `"Inter Tight", Arial, Helvetica, sans-serif`
- **Scale:** display 93px/0.9 w800, heading-xl 67px/1.05 w500, heading-lg 65px/1.02 w500, heading 54px/0.92 w700, heading-sm 30px/1.12 w700, subheading 16px/1.07 w800, body 14px/1.03 w800

## Shape, space and depth

- **Radius:** sm 12.8819px (card), md 16.5625px (card), lg 24px, xl 25.7639px, full 9999px (pills)
- **Spacing:** 1320px max content width, 75px card padding
- **Elevation:** sm `rgba(14, 12, 13, 0.3) 0px 32px 80px 0px`; md `rgba(14, 12, 13, 0.12) 0px 29.4444px 73.6111px 0px, rgba(255, 255, 255, 0.45) 0px 0.920139px 0px 0px inset`
- **Motion:** instant 45ms, fast 180ms, base 260ms, moderate 540ms, slow 980ms; easing `linear`
- **Breakpoints:** 480px, 640px, 901px, 960px, 1024px, 1200px

## Component recipes

- **Primary button:** transparent background, #323232 text, radius 0px, padding 0px 7px, Inter Tight 500 66px
- **Secondary button:** transparent background, #fbfbfb text, radius 50%, padding 1px 6px, Inter Tight 800 26px
- **Secondary button:** #fbfbfb background, #0e0c0d text, radius 999px, padding 0px 32px, Inter Tight 700 14px
- **Card:** #4f4944 background, radius 12.8819px, no shadow

## Rules

- Do: Use `#dadada` as the canvas and build every surface from the token table above — never invent intermediate grays
- Do: Use #ff7db3 exclusively for interactive moments (buttons, links, key fills) — it is the energy of the system
- Do: Use fully-rounded (pill, 9999px) radii for buttons and tags
- Do: Default interactive transitions to 260ms with the extracted easing tokens
- Don't: introduce colors outside the 12-token palette extracted above
- Don't: add springy/bounce motion — the source uses the timing functions listed under Tokens — Motion
- Don't: stack multiple shadows — keep elevation minimal and let whitespace separate content

## Tailwind v4 theme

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

## Full specification

The complete measured spec — state matrix, page blueprint, responsive behaviour, real copy and starter components — is in [design.md](design.md) in this folder. Read it before building a full page.
