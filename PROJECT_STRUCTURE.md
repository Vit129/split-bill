# Project Structure (`kaiten-sushi-calc`)

> Linked docs: [README.md](README.md) | [PRODUCT.md](PRODUCT.md) | [DESIGN.md](DESIGN.md) | [ARCHITECTURE.md](ARCHITECTURE.md)

## Folder tree

```text
kaiten-sushi-calc/
  index.html             HTML shell with #sushi and #split containers
  src/
    config/              brands.ts, bill-presets.ts, colors.ts, typography.ts, features.ts, version.ts
    strings/             th.ts (all Thai user-facing copy)
    logic/               billing.ts, cells.ts, split.ts, view-model.ts, money.ts, expr.ts, bill-text.ts, split-text.ts, share-code.ts, escape.ts
    integrations/        browser local storage & WebRTC peer sharing
    ui/                  shell.ts (tab switcher), app.ts (#sushi), render.ts, split/ (#split), styles.css
  tests/
    *.test.ts            Node unit & architecture-guard tests
    fixtures/            shared test scenarios
    pages/               Playwright page objects (sushi-page.ts, split-page.ts, shell-page.ts)
    web/                 Playwright browser tests (phone, tablet, desktop)
  scripts/               start/release/deploy helpers
```

## Role to path

| Role | Path | Notes |
|---|---|---|
| core (logic) | `src/logic/` | Pure functions; no DOM, storage, or network |
| config | `src/config/` | Hex colors only in `colors.ts`; numeric font sizes only in `typography.ts` |
| strings | `src/strings/th.ts` | Single home for Thai UI text |
| io (integrations) | `src/integrations/` | Browser storage and WebRTC sharing |
| ui & composition | `src/ui/`, `index.html` | `src/ui/shell.ts` mounts `#sushi` and `#split` |
| tests & guards | `tests/`, `tests/pages/`, `tests/web/` | Mirrors roles; `architecture-guard.test.ts` enforces layer rules |

## Structure deviations

- §4 UI/test exception (accepted 2026-11-22): `tests/web/*.spec.ts` and `tests/pages/*.ts` import `STRINGS` keys from `src/strings/th.ts` so expected text stays synced with the translator.

## Entry points & test commands

- **Dev server:** `npm run dev` (`http://localhost:5173`) or `npm start` (menu; `npm start 2` runs checks)
- **Unit + architecture guard tests:** `npm test` (`node --test "tests/*.test.ts"`)
- **Browser E2E tests:** `npm run test:web` (Playwright)
- **Typecheck + build:** `npm run build` (outputs to `dist/`)
