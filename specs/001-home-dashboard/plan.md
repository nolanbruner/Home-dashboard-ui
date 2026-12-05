# Implementation Plan: Personal Home Dashboard

**Branch**: `development/001-home-dashboard` | **Date**: 2026-12-05 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/001-home-dashboard/spec.md`

## Summary

Deliver an Angular 22 zoneless SPA MVP: main shell, home at-a-glance, and seven lazy-loaded
sections (calendar, tasks, reminders, weather, news, stocks, automations) powered entirely by
domain-level mock APIs and NgRx SignalStores. Single owner, read-only tasks/reminders. Validates
layout, navigation, loading/empty/error UX, and constitution layering before backend integration.

## Technical Context

**Language/Version**: TypeScript 6, Angular 22 (standalone, zoneless, signals)

**Primary Dependencies**: `@ngrx/signals`, `zod` 4, `primeng` 22, `@primeuix/themes`,
`tailwindcss` 4 + `tailwindcss-primeui`, `angular-eslint`, Prettier, Vitest via `ng test`

**Storage**: None (in-memory mock data only in v1)

**Testing**: Vitest + jsdom; factories per domain model; store and component specs per
constitution Principle X

**Target Platform**: Desktop-first browser SPA (modern Chromium, Firefox, Safari)

**Project Type**: Single-page web application (greenfield scaffold at repo root)

**Performance Goals**: Home interactive with mock delay default 300ms; lazy chunks per feature;
home secondary widgets may use `@defer` where appropriate

**Constraints**: No live backend for section data; no auth; `test` selector prefix; bundle budgets
default Angular production limits; ESLint layer boundaries enforced

**Scale/Scope**: 1 user; 8 routes; 7 domain stores; ~15–25 presentational components (estimate)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Requirement for this feature | Status |
| --- | --- | --- |
| I Architecture | Five layers; lazy features; no cross-feature imports; domains finalized in research R3 | PASS |
| II Style | `test` prefix, strict TS, Prettier/ESLint | PASS |
| III Angular 22 | Zoneless, signals, control flow, no experimental APIs | PASS |
| IV Signals | Stores + mock Promises; no component `subscribe()` | PASS |
| V SignalStore | Per-domain stores with loading/error | PASS |
| VI Settings | `appSettings.json` + Zod; mock flags; no secrets | PASS |
| VII Security | No auth/tokens; external news links only; no innerHTML bodies | PASS |
| VIII UI | PrimeNG + Tailwind tokens; a11y on async states | PASS |
| IX Errors | Section-level safe errors + retry | PASS |
| X Testing | Vitest, factories, branch coverage on stores/widgets | PASS |
| XI Dependencies | No new packages beyond stack; stable versions only | PASS |

**Post-design re-check**: PASS — mock-only scope aligns with FR-007; no constitution deviations.
Complexity Tracking not required.

## Project Structure

### Documentation (this feature)

```text
specs/001-home-dashboard/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── mock-section-keys.md
│   ├── ui-view-contract.md
│   └── future-http-api.md
├── spec.md
├── checklists/
└── tasks.md             # /speckit-tasks (next)
```

### Source Code (repository root)

```text
public/
  appSettings.json
  appSettings.local.example.json
src/
  app/
    app.config.ts
    app.routes.ts
    app.ts
    core/
      settings/
      http/                 # problem-details interceptor stub; no section HTTP in v1
      observability/
      theme/
    layout/main/
    shared/ui/
      section-card/
      empty-state/
      async-region/
    domains/
      calendar/
      task/
      reminder/
      weather/
      news/
      market/
      automation/
    features/
      home/
      calendar/
      tasks/
      reminders/
      weather/
      news/
      stocks/
      automations/
  styles.css
angular.json
eslint.config.js
.prettierrc
.nvmrc
```

**Structure Decision**: Single Angular app at repo root. Domain slice per entity group; one
feature folder per nav section plus `home`. Mock APIs live in domains to allow home + feature
routes to share stores (`providedIn: 'root'`).

## Phase 0 & 1 Artifacts

- **research.md** — mock pattern, domain map, backend deferral (complete).
- **data-model.md** — entities and store view fields (complete).
- **contracts/** — section keys, UI async contract, future HTTP sketch (complete).
- **quickstart.md** — validation scenarios (complete).

## Implementation Phases (for `/speckit-tasks`)

1. **Scaffold** — Angular 22 CLI, Tailwind, PrimeNG, ESLint aliases, settings + theme, empty
   shell route.
2. **Shared UI** — `async-region`, empty state, section card.
3. **Domains** — For each domain: schema, model, factory, mock API, store (+ specs).
4. **Layout & nav** — `MainLayout`, lazy route table, feature flags hide routes.
5. **Home** — Smart page pulling domain stores; bounded summaries; `@defer` for lower-priority
   tiles if needed for budget.
6. **Features** — Seven section pages (read-only lists/detail); refresh wired to stores.
7. **Polish** — Global error handler stub, quickstart verification, constitution checklist in
   tasks.

## Complexity Tracking

> No violations requiring justification.