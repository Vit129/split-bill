# split-bill (`kaiten-sushi-calc`) — Design

> Linked docs: [README.md](README.md) | [PRODUCT.md](PRODUCT.md) | [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) | [ARCHITECTURE.md](ARCHITECTURE.md)

## Design Tokens
Defined centrally in `src/config/colors.ts` and `src/config/typography.ts` (enforced by `tests/architecture-guard.test.ts`; CSS consumes variables without raw hex literals or numeric `font-size`):

- **Base Surfaces & Ink:** `#F4F4F5` (canvas), `#FFFFFF` (surface), `#E4E4E7` (borders/lines), `#18181B` (ink), `#3F3F46` (soft ink), `#71717A` (muted)
- **Semantic Status:** Success `#047857` / `#ECFDF5`, Warning `#B45309` / `#FFFBEB`, Danger `#B91C1C` / `#FEF2F2`
- **Brand Themes:** Distinct primary/soft/border accents for `sushiro`, `hama`, `katsumidori`, `onodera`, and `genki`
- **Plate Swatches:** 14 color tokens (`white`, `red`, `silver`, `gold`, `black`, `green`, `blue`, `orange`, `brown`, `pink`, `gray`, `cream`, `crimson`, `navy`)
- **Typography:** `"Plus Jakarta Sans", "Noto Sans Thai", system-ui, sans-serif` across 6 scale tokens (`11px` micro → `28px` hero)

## Layout & Interaction Rules
1. **Two-Screen Hash Shell (`src/ui/shell.ts`):** Top tab switcher between `#sushi` (Kaiten Sushi) and `#split` (Split Bill); click navigation preserves the active screen in the URL hash across reloads.
2. **Tap-First Counting:** In Person mode, tapping a participant chip sets the active counting target (`กำลังนับให้: ...`) so plate `+`/`-` taps increment that person directly.
3. **All User-Facing Text Centralized:** Every Thai label, status badge, and unverified-brand warning banner lives in `src/strings/th.ts`.
4. **Responsive Multi-Device Layout:** Verified by Playwright browser tests (`npm run test:web`) across phone, tablet, and desktop viewports.

## Screens & Copy

- **Sushi Screen (`#sushi`):** Conveyor-belt sushi plate-counting calculator (`src/ui/app.ts`) with brand selector, plate color swatches, extras, budget bar, and table/person splitting.
- **Split Screen (`#split`):** General itemized restaurant bill splitter (`src/ui/split/split-app.ts`) with categorized items (`food`, `drink`, `alcohol`), discounts, SC/VAT, and optional whole-baht rounding.
- **Live UI / Prototype:** Served directly by `npm run dev` (`http://localhost:5173`, `index.html`).
