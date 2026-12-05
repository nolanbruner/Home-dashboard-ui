# Quickstart: Validate home dashboard MVP

**Prerequisites**: Node.js per `.nvmrc` (after scaffold), feature branch
`development/001-home-dashboard`.

## 1. Install and quality gates

After implementation exists at repo root:

```bash
npm ci
npx prettier --check .
npx ng lint
npx ng test --watch=false
npx ng build
```

All commands MUST pass before merge (constitution).

## 2. Run the app

1. Copy `public/appSettings.local.example.json` to `public/appSettings.local.json`
   (git-ignored).
2. Set `"loadLocalAppSettings": true` in `public/appSettings.json` (or only in an uncommitted
   local edit) so the app merges the local file. When `false`, the app does not request
   `appSettings.local.json` (no 404 in Network).
3. Register a free [PrimeUI Community license](https://primeui.dev/licenses/community) and
   paste the key into `primeUiLicense` in the local file. PrimeNG 22 shows an on-screen notice
   when the key is missing or invalid.
4. Start the dev server:

```bash
npx ng serve
```

Open `http://localhost:4200/`. Expect home summary with mock calendar, tasks, weather, and
automation regions.

For an empty stocks watchlist demo, add `"emptyStocksWatchlist": true` under `mock` in the
local settings file, then open `/stocks`.

## 3. Scenario checks (maps to spec)

| #      | Action                                                                        | Expected                                                            |
| ------ | ----------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| SC-001 | Open `/`                                                                      | Within one screen: ≥3 calendar items and ≥5 open tasks identifiable |
| SC-003 | Nav to `/weather`, click **Home**                                             | Back on home in ≤2 clicks                                           |
| SC-004 | On `/stocks`, click refresh                                                   | Loading then updated `quotedAt` / visible change                    |
| FR-003 | Temporarily add `"weather"` to `mock.simulateSectionErrors` in local settings | Weather shows error + retry; other home regions OK                  |
| FR-008 | Open `/tasks`                                                                 | List visible; no add/edit/complete buttons                          |

Local overrides: copy `public/appSettings.local.example.json` to
`public/appSettings.local.json` (git-ignored).

## 4. Automated proof

- Domain store specs: load success, simulated failure, refresh.
- Home page spec: at least one widget renders mock headline text from factories.
- See `data-model.md` for entities; `contracts/ui-view-contract.md` for state rules.

## 5. Out of scope smoke

- No network calls to `:5187` for section data in v1 (browser devtools Network tab).
- No login or token storage.

## Notes (implementation validation 2026-12-05)

- Automated gates: `ng test` (31 tests), `ng lint`, `ng build` (initial bundle exceeds default
  500kB budget — PrimeNG + theme; lazy routes in place for features).
- SC-001–SC-004 / FR-003 / FR-008: covered by unit specs + manual checks in §3 above.
- Empty stocks watchlist: mock API returns quotes by default; empty UI verified in
  `stocks-page.spec.ts` with `loadQuotes: []`.
