---
version: alpha
name: split-bill (kaiten-sushi-calc)
description: Design tokens and UI rules for the Kaiten Sushi Calc and Split Bill two-screen web app.
omitted:
  - spacing
  - motion
colors:
  ink: "#18181B"
  ink-soft: "#3F3F46"
  muted: "#71717A"
  line: "#E4E4E7"
  canvas: "#F4F4F5"
  surface: "#FFFFFF"
  success: "#047857"
  success-soft: "#ECFDF5"
  warning: "#B45309"
  warning-soft: "#FFFBEB"
  danger: "#B91C1C"
  danger-soft: "#FEF2F2"
  plate:
    white: "#F4F4F5"
    red: "#D7000F"
    silver: "#94A3B8"
    gold: "#D4AF37"
    black: "#18181B"
    green: "#16A34A"
    blue: "#2563EB"
    orange: "#EA580C"
    brown: "#78350F"
    pink: "#EC4899"
    gray: "#9CA3AF"
    cream: "#FEF3C7"
    crimson: "#9F1239"
    navy: "#1E3A8A"
  brand:
    sushiro-primary: "#D7000F"
    sushiro-soft: "#FEF2F2"
    sushiro-border: "#FECACA"
    hama-primary: "#0284C7"
    hama-soft: "#F0F9FF"
    hama-border: "#BAE6FD"
    katsumidori-primary: "#B45309"
    katsumidori-soft: "#FFFBEB"
    katsumidori-border: "#FDE68A"
    onodera-primary: "#1E293B"
    onodera-soft: "#F1F5F9"
    onodera-border: "#CBD5E1"
    genki-primary: "#EA580C"
    genki-soft: "#FFF7ED"
    genki-border: "#FED7AA"
typography:
  micro:
    fontFamily: '"Plus Jakarta Sans", "Noto Sans Thai", system-ui, sans-serif'
    fontSize: "11px"
  label:
    fontFamily: '"Plus Jakarta Sans", "Noto Sans Thai", system-ui, sans-serif'
    fontSize: "12px"
  body:
    fontFamily: '"Plus Jakarta Sans", "Noto Sans Thai", system-ui, sans-serif'
    fontSize: "14px"
  subtitle:
    fontFamily: '"Plus Jakarta Sans", "Noto Sans Thai", system-ui, sans-serif'
    fontSize: "16px"
  title:
    fontFamily: '"Plus Jakarta Sans", "Noto Sans Thai", system-ui, sans-serif'
    fontSize: "20px"
  hero:
    fontFamily: '"Plus Jakarta Sans", "Noto Sans Thai", system-ui, sans-serif'
    fontSize: "28px"
rounded:
  tag: "6px"
  icon: "8px"
  segment-item: "9px"
  input: "10px"
  control: "12px"
  plate-row: "14px"
  card: "16px"
  modal: "18px"
  pill: "999px"
components:
  body:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    typography: "{typography.body}"
  muted-on-surface:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
  muted-on-canvas:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
  muted-on-warning-soft:
    backgroundColor: "{colors.warning-soft}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
  banner-warn:
    backgroundColor: "{colors.warning-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    typography: "{typography.label}"
  status-ok:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.success}"
    typography: "{typography.label}"
  status-warn:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.warning}"
    typography: "{typography.label}"
  status-danger:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.danger}"
    typography: "{typography.label}"
  btn-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
    typography: "{typography.label}"
  grand-muted:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.line}"
    typography: "{typography.label}"
  totals-label:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.body}"
  receipt-tag-sushiro:
    backgroundColor: "{colors.brand.sushiro-soft}"
    textColor: "{colors.brand.sushiro-primary}"
    rounded: "{rounded.tag}"
    typography: "{typography.micro}"
  person-chip-active-sushiro:
    backgroundColor: "{colors.brand.sushiro-primary}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    typography: "{typography.body}"
  person-chip-active-remove-sushiro:
    backgroundColor: "{colors.brand.sushiro-primary}"
    textColor: "{colors.muted}"
  brand-tab-active-sushiro:
    backgroundColor: "{colors.brand.sushiro-primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
    typography: "{typography.label}"
  brand-tab-active-hama:
    backgroundColor: "{colors.brand.hama-primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
    typography: "{typography.label}"
  brand-tab-active-genki:
    backgroundColor: "{colors.brand.genki-primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
    typography: "{typography.label}"
---

# split-bill (`kaiten-sushi-calc`) — Design

> Linked docs: [README.md](README.md) | [PRODUCT.md](PRODUCT.md) | [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) | [ARCHITECTURE.md](ARCHITECTURE.md)

## Overview
Design specification for `split-bill` (`kaiten-sushi-calc`), a two-screen web app with a conveyor-belt sushi plate-counting calculator (`#sushi`) and a general itemized restaurant bill splitter (`#split`). Design tokens are defined centrally in `src/config/colors.ts` and `src/config/typography.ts`, enforced by `tests/architecture-guard.test.ts`, and injected as CSS variables at boot by `src/ui/app.ts` so `src/ui/styles.css` consumes variables without raw hex literals or numeric `font-size` values.

## Colors
The code owns these values (src/config/colors.ts, src/config/typography.ts); the YAML above is a copy, so change the code first and this file in the same commit.

- **Base Surfaces & Ink:** `canvas` (page background), `surface` (card/header/modal background), `line` (borders/lines), `ink` (primary text and dark controls), `ink-soft` (totals labels and secondary links), `muted` (hints, labels, and captions).
- **Semantic Status:** `success` / `success-soft`, `warning` / `warning-soft`, and `danger` / `danger-soft`. In `src/ui/styles.css`, `warning-soft` is used on `.banner-warn`; `success-soft` and `danger-soft` are defined in `src/config/colors.ts` and exposed as CSS variables, with no direct rules consuming them yet.
- **Brand Themes (`brand`):** Distinct primary/soft/border accents for `sushiro` (default active brand in `src/logic/cells.ts`), `hama`, `katsumidori`, `onodera`, and `genki`.
- **Plate Swatches (`plate`):** 14 color tokens (`white`, `red`, `silver`, `gold`, `black`, `green`, `blue`, `orange`, `brown`, `pink`, `gray`, `cream`, `crimson`, `navy`).
- **Single Theme:** Only one light theme is defined in `src/config/colors.ts`.
- **Note on `var(--chip)`:** `.pill` in `src/ui/styles.css` references `var(--chip)`, which is not defined in `applyTokens()` in `src/ui/app.ts`.

## Typography
- Font stack defined in `src/config/typography.ts`: `"Plus Jakarta Sans", "Noto Sans Thai", system-ui, sans-serif`, loaded in `index.html` via Google Fonts (`Noto Sans Thai` weights 400, 600, 700, 800; `Plus Jakarta Sans` weights 500, 700, 800).
- Six scale tokens range from `11px` (`micro`) to `28px` (`hero`); no `clamp()` font sizes are used.
- `src/ui/styles.css` applies weights `600`, `700`, and `800` per component rule (for example `h1` and `h2` at `800`, `h3` at `700`, `.chip` at `600`). Share codes in `.modal textarea.code` use `ui-monospace, monospace`.
- On coarse-pointer devices (`@media (pointer: coarse)`), `.input`, `.field`, and `select` bump to `var(--text-subtitle)` (`16px`) to stop iOS zoom on focus.

## Layout
- **Two-Screen Hash Shell (`src/ui/shell.ts`):** Top sticky tab switcher (`--shell-h: 52px`) between `#sushi` (Kaiten Sushi) and `#split` (Split Bill); click navigation preserves the active screen in the URL hash across reloads.
- **Tap-First Counting:** In Person mode, tapping a participant chip sets the active counting target (`กำลังนับให้: ...`) so plate `+`/`-` taps increment that person directly.
- **Responsive Multi-Device Layout:** Verified by Playwright browser tests (`npm run test:web`) across phone, tablet, and desktop viewports.
  - One column on phones, a two-column person grid on tablets (600px up), and a sticky summary sidebar on desktop (1024px up).
  - Touch screens (`pointer: coarse`): at least `44px` tap targets and `16px` input text.
- **Spacing Tokens:** No central spacing token file exists (`omitted: spacing`); paddings and gaps live directly in `src/ui/styles.css`.

## Elevation & Depth

Flat surfaces separated by `line`. Only the active segment and the plate swatches have a small shadow, made from `line`.

## Shapes

Radii go from `6px` tags to `18px` modals (cards are `16px`); pills use `999px`. Plates and brand dots are circles.

## Motion & Micro-interaction
- No motion tokens are defined (`omitted: motion`).
- The only CSS transition in `src/ui/styles.css` is `.toast` (`opacity 200ms, transform 200ms`) when toggling `.is-visible`.

## Voice & Content Strategy
- **All User-Facing Text Centralized:** Every Thai label, status badge, and unverified-brand warning banner lives in `src/strings/th.ts`.
- Markup builders (`src/ui/render.ts`, `src/ui/split/split-render.ts`) reference `STRINGS` keys and escape user-typed values with `esc()`.

## Components
The `components` YAML block records 18 real text/background pairs verified in `src/ui/styles.css`, `src/ui/render.ts`, and `src/ui/split/split-render.ts`:
- `body`, `card`, `muted-on-surface`, `muted-on-canvas`, `muted-on-warning-soft`, `banner-warn`, `totals-label`: core surface, muted, and warning-banner pairs.
- `status-ok`, `status-warn`, `status-danger`: semantic status text on `surface` (`.level-ok`, `.status-connected`, `.level-warn`, `.level-over`, `.status-failed`).
- `btn-primary`, `grand-muted`: dark `ink` containers (`.btn-primary`, `.grand`, `.toast`, `.tab.is-active`, `.split-mark`) with `surface` or `line` text.
- `receipt-tag-sushiro`: brand soft background with primary text on the receipt `.tag`. `.chip-tax` declares the same colors, but the later `.chip` rule overrides it, so that badge renders as `ink` on `surface`.
- `person-chip-active-sushiro`, `person-chip-active-remove-sushiro`: the label and the ✕ button on the selected person chip (`.person-chip.is-active`).
- **Known contrast gaps (AA asks for 4.5:1):** the ✕ on a selected person chip is 1.04:1 to 3.03:1 depending on the brand, its label is as low as 1.21:1 (`onodera`), and the receipt tag is 3.84:1 for `hama` and 3.35:1 for `genki`.
- `brand-tab-active-sushiro`, `brand-tab-active-hama`, `brand-tab-active-genki`: active `.brand-tab.is-active` buttons with `surface` text on brand primary backgrounds. `katsumidori` and `onodera` use the same CSS rule dynamically via `--brand-tab`, and non-default brands also swap `--brand-primary`, `--brand-soft`, and `--brand-border` on `.tag`, `.person-chip.is-active`, `.btn-ghost`, `.btn-danger`, `.step-primary`, `.chip.is-active`, `.accent`, and `.preset-price`.
- **Plate Swatches:** No component entry is listed for `plate.*` because `.plate-swatch` places the price text inside `.plate-inner` (`background: var(--surface); color: var(--ink)`), so no text sits directly on a plate color.

## Do's and Don'ts
- **Do** define all colors in `src/config/colors.ts` and all numeric font sizes in `src/config/typography.ts`, then update this file's YAML in the same commit.
- **Don't** put raw hex color literals or numeric `font-size` values in `src/ui/styles.css` (enforced by `tests/architecture-guard.test.ts`).
- **Do** keep all user-facing Thai labels, status badges, and unverified-brand warning banners in `src/strings/th.ts`.
- **Do** keep tap targets at least `44px` and inputs at `16px` (`--text-subtitle`) on touch screens (`pointer: coarse`).
- **Don't** use swipe navigation between the two top-level screens; the shell switches only on tab click and persists state in the URL hash.

## Screens
- **Entry Points:** `index.html` loads `src/ui/styles.css` and `src/ui/shell.ts`, which renders the `#sushi-screen` (`src/ui/app.ts`) and `#split-screen` (`src/ui/split/split-app.ts`) containers.
- **Screen Terms:**
  - `#sushi` — Kaiten Sushi (top tab left)
  - `#split` — Split Bill (top tab right)
- **Screen Index:**
  - **Sushi Screen (`#sushi`):** Conveyor-belt sushi plate-counting calculator (`src/ui/app.ts`) with brand selector, plate color swatches, extras, budget bar, and table/person splitting.
  - **Split Screen (`#split`):** General itemized restaurant bill splitter (`src/ui/split/split-app.ts`) with categorized items (`food`, `drink`, `alcohol`), discounts, SC/VAT, and optional whole-baht rounding.
- **Live UI / Prototype:** Served directly by `npm run dev` (`http://localhost:5173`, `index.html`).
