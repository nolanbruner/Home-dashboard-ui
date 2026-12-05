# PR constitution compliance (T045)

MVP implements **Principles I–XI** per `plan.md` Constitution Check:

- **I** Layered folders with path aliases and ESLint `no-restricted-imports` patterns.
- **II** `test` selector prefix, strict TS/Prettier/ESLint.
- **III–IV** Zoneless Angular 22, signals, built-in control flow.
- **V** Per-domain NgRx SignalStores with loading/error (and `lastUpdatedAt` where required).
- **VI** `public/appSettings.json` validated via Zod; optional local merge in dev.
- **VII** No auth/tokens; external news links only.
- **VIII** PrimeNG + Tailwind 4.
- **IX** Section-level `async-region` with retry.
- **X** Store specs + UI specs (T011–T013, T017–T021, T023, T037–T040).
- **XI** Stack versions per `package.json` (no extra libs).

Paste this file’s summary into the PR description.