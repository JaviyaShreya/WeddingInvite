---
name: "Nayan & Gopi — Editorial Wedding Invitation"
description: "Warm ivory parchment, deep heritage wine, botanical sage, and antique champagne gold design system for a bespoke, playful-yet-timeless digital wedding invitation."
---

## Overview

A luxury editorial digital wedding invitation system crafted for **Nayan & Gopi** (1 & 2 February 2027). It blends tactile paper-and-wax-seal warmth with generous breathing room, high-fashion Didone serif headlines, crisp geometric body copy, and lighthearted family humor. Designed mobile-first with clean modular sections that scale effortlessly to desktop viewports.

## Colors

The palette pairs warm ivory parchment surfaces (`#FFF8F5`) with deep heritage wine (`#510E20`) as the primary anchor, botanical sage (`#4D6454`) for garden and Haldi/Mehendi accents, and antique champagne gold (`#B78937`) for wax seals, rings, and celebratory highlights.

- **Primary (Heritage Wine):** Anchors primary CTAs, wax seals, monogram crests, and key headlines.
- **Secondary (Botanical Sage):** Used for foliage accents, survival-guide badges, and garden event cards.
- **Accent (Champagne Gold):** Reserved for wedding ring motifs, hairlines, and celebratory highlights.

```yaml
colors:
  accent: "#B78937"
  accent-light: "#FFEED9"
  accent-shimmer: "#F2BE66"
  light:
    primary: "#510E20"
    on-primary: "#FFFFFF"
    primary-container: "#6E2535"
    on-primary-container: "#FFECED"
    secondary: "#4D6454"
    on-secondary: "#FFFFFF"
    secondary-container: "#CFE9D4"
    on-secondary-container: "#1F3527"
    tertiary: "#604100"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFEED9"
    on-tertiary-container: "#432C00"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF8F5"
    on-background: "#211A14"
    surface: "#FFF8F5"
    surface-dim: "#E6D7CC"
    surface-bright: "#FFF8F5"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FFF1E7"
    surface-container: "#FAEBE0"
    surface-container-high: "#F4E5DA"
    surface-container-highest: "#EFE0D5"
    on-surface: "#211A14"
    surface-variant: "#F6DCDF"
    on-surface-variant: "#544244"
    outline: "#867274"
    outline-variant: "#D9C1C3"
  dark:
    primary: "#FFB2BD"
    on-primary: "#5B1727"
    primary-container: "#6E2535"
    on-primary-container: "#FFECED"
    secondary: "#B3CDB9"
    on-secondary: "#1F3527"
    secondary-container: "#354C3D"
    on-secondary-container: "#CFE9D4"
    tertiary: "#F2BE66"
    on-tertiary: "#432C00"
    tertiary-container: "#553900"
    on-tertiary-container: "#FFEED9"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#19120C"
    on-background: "#EFE0D5"
    surface: "#19120C"
    surface-dim: "#19120C"
    surface-bright: "#403830"
    surface-container-lowest: "#130D07"
    surface-container-low: "#211A14"
    surface-container: "#261E17"
    surface-container-high: "#302821"
    surface-container-highest: "#3C332C"
    on-surface: "#EFE0D5"
    surface-variant: "#544244"
    on-surface-variant: "#D9C1C3"
    outline: "#A18B8E"
    outline-variant: "#544244"
```

## Typography

**Bodoni Moda** brings editorial high-contrast serif elegance to couple names, section titles, and event headers. **Raleway** keeps playful bios, schedule notes, and RSVP controls airy and effortless to read. **Red Hat Mono** handles countdown digits, dates, and times with `tabular-nums` precision.

```yaml
typography:
  display-lg:
    fontFamily: "Bodoni Moda"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 54px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Bodoni Moda"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Bodoni Moda"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Bodoni Moda"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Bodoni Moda"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Bodoni Moda"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Raleway"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0.15px
  body-lg:
    fontFamily: "Raleway"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0.1px
  body-md:
    fontFamily: "Raleway"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0.15px
  label-lg:
    fontFamily: "Raleway"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.5px
  label-sm:
    fontFamily: "Raleway"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 1.2px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0.5px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.8px
```

## Layout & Spacing

Mobile-first single-column editorial flow (`390px` base) with generous `24px` page margins and `48px` vertical section breathing room, expanding cleanly to a centered `768px`–`1024px` editorial canvas on desktop with 2-column event and couple grids.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Tonal layering on warm parchment (`surface` → `surface-container-low` → `surface-container`) paired with delicate `1px` `outline-variant` hairlines and subtle warm ambient shadows for interactive wax seals and elevated invitation cards. No glassmorphism or heavy drop shadows.

## Shapes

Softly rounded editorial cards (`16px`–`24px`) paired with pill-shaped interactive RSVP chips and buttons (`9999px`), and archival arch frames on hero couple portraits.

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 16px
  lg: 24px
  xl: 32px
  full: 9999px
```

## Motion & Micro-interaction

Motion is unhurried, ceremonial, and tactile—inspired by parting silk curtains, breaking a wax seal, and two golden wedding rings gliding into alignment. Interactive taps respond crisply within `150ms`, while the gate reveal and ring transition unfold over `650ms`–`900ms` with gentle deceleration. Honours `prefers-reduced-motion` and animates only `transform`, `opacity`, and color.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  ring-glide:
    duration: 850ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  gate-open:
    duration: 700ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  surface-enter:
    duration: 350ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, celebratory, and playfully self-aware—like a witty sibling hosting the best party of the year. Balances genuine family affection with dry humor about baraat stamina, dessert counters, and dummy names.
- **Capitalisation:** Title Case for event names and display headings; sentence case for playful bios, notes, and form helpers.
- **Button and action labels:** Inviting, action-oriented verbs (`Tap to Open`, `Lock In My Plate`, `View Map`, `Reveal the Date`).
- **Numbers & dates:** Tabular numerals for countdowns (`01–02 FEB 2027`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
