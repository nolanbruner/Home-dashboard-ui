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

```bash
npx ng serve
```

Open `http://localhost:4200/`. Expect home summary with mock calendar, tasks, weather, and
automation regions.

## 3. Scenario checks (maps to spec)

| # | Action | Expected |
| --- | --- | --- |
| SC-001 | Open `/` | Within one screen: ≥3 calendar items and ≥5 open tasks identifiable |
| SC-003 | Nav to `/weather`, click **Home** | Back on home in ≤2 clicks |
| SC-004 | On `/stocks`, click refresh | Loading then updated `quotedAt` / visible change |
| FR-003 | Temporarily add `"weather"` to `mock.simulateSectionErrors` in local settings | Weather shows error + retry; other home regions OK |
| FR-008 | Open `/tasks` | List visible; no add/edit/complete buttons |

Local overrides: copy `public/appSettings.local.example.json` to
`public/appSettings.local.json` (git-ignored).

## 4. Automated proof

- Domain store specs: load success, simulated failure, refresh.
- Home page spec: at least one widget renders mock headline text from factories.
- See `data-model.md` for entities; `contracts/ui-view-contract.md` for state rules.

## 5. Out of scope smoke

- No network calls to `:5187` for section data in v1 (browser devtools Network tab).
- No login or token storage.