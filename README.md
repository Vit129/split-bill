# split-bill

Browser app for counting sushi plates and splitting restaurant bills by item, with service charge and VAT calculations.

## Running it

```bash
npm install
npm start          # menu: dev server, tests, build, preview, release
npm run deploy     # publish main to GitHub Pages from this machine (gh-pages branch)
npm run dev        # dev server at http://localhost:5173
npm run build      # tests + typecheck + static build into dist/
npm test           # unit tests (Node 22.18+ runs the TypeScript directly)
npm run test:web   # browser tests at phone, tablet and desktop sizes (Playwright)
```

`npm start 2` runs an option without the menu, which is handy for scripts and CI.

## Docs

- [PRODUCT.md](PRODUCT.md) — product scope, features, and business/tax mode terms
- [DESIGN.md](DESIGN.md) — design tokens, screens, and Thai copy conventions
- [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) — folder tree, role-to-path guard map, and test commands
- [ARCHITECTURE.md](ARCHITECTURE.md) — layer rules, data/money model, domain language, and testing invariants

## Licence

Apache License 2.0. See [LICENSE](LICENSE).
