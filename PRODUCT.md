# split-bill (`kaiten-sushi-calc`) — Product

> Linked docs: [README.md](README.md) | [DESIGN.md](DESIGN.md) | [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) | [ARCHITECTURE.md](ARCHITECTURE.md)

## Problem
Splitting a conveyor-belt sushi meal or shared restaurant bill by hand is error-prone when different brands have different plate pricing and tax rules (`VAT included + SC 10%` vs `++` SC 10% + VAT 7%), discounts, extra items, and shared pools.

## Solution
A local-first Thai-language browser calculator (`#sushi` and `#split` screens) that computes integer-satang exact totals and per-person shares with zero backend dependencies.

## Target Users
- **Groups dining at kaiten sushi chains** (`sushiro`, `hama`, `katsumidori`, `onodera`, `genki`) counting plates per person or splitting evenly across a table.
- **Friends splitting general restaurant bills** by item category (`food`, `drink`, `alcohol`), discounts, SC/VAT, and optional whole-baht rounding.

## Core Capabilities
1. **Kaiten Sushi Calculator (`#sushi`):**
   - Select from 5 preset chains (`sushiro`, `hama`, `katsumidori`, `onodera`, `genki`) with per-brand plate colors, prices, tax mode (`vat_included` or `plus_plus`), and verification status banner.
   - Track a net budget (`งบสุทธิ`) with live remaining/warning/over-budget status.
   - Switch between **Table mode** (split grand total evenly) and **Person mode** (tap a diner or shared pool `กองกลาง`, count plates/extras per person, split SC/VAT proportionally or equally).
   - Quick-add drinks/sides/specials and copy formatted bill text (`src/logic/bill-text.ts`).
2. **Itemized Bill Splitter (`#split`):**
   - Add categorized items (`food`, `drink`, `alcohol`) manually or from quick-fill presets (`src/config/bill-presets.ts`).
   - Apply discounts, SC 10%, and VAT 7%, allocate per person, optionally round to whole baht, and copy split summary (`src/logic/split-text.ts`).
3. **Browser Persistence:** Auto-saves bill state locally in browser storage (`src/integrations/`). WebRTC peer table sharing (`src/config/features.ts` `SHARE_ENABLED = false`) is kept in the repo behind a feature flag.

## Business & Domain Terms

- **Table Mode (`หารเท่ากัน`):** Counts plates and extras across the whole table and divides the grand total evenly among diners.
- **Person Mode (`แยกตามคน`):** Assigns plates and extras to individual diners or the shared pool, allocating discounts and charges proportionally (or equally when configured).
- **Shared Pool (`กองกลาง`):** Items or plates ordered for the table as a whole in Person mode whose cost splits evenly across all participants.
- **Tax Type (`vat_included` vs `plus_plus`):** Per-brand pricing rule indicating whether plate prices already include VAT 7% (needing only SC 10%) or are `++` (needing both SC 10% and VAT 7%).
- **Brand Verification Status (`verified` / `unverified`):** Metadata flag on `BrandDef` (`src/config/brands.ts`) controlling whether the UI shows the unverified-pricing warning banner.
