# Research: Personal Home Dashboard (MVP / mock data)

**Date**: 2026-12-05  
**Feature**: `001-home-dashboard`

## R1 — Greenfield Angular layout

- **Decision**: Scaffold the Angular 22 SPA at the repository root (`src/`, `angular.json`,
  `public/`) on this branch; Spec Kit artifacts stay under `specs/` and `.specify/`.
- **Rationale**: Constitution and copilot instructions assume a single SPA; no `package.json`
  exists yet. Monorepo split is unnecessary for one dashboard.
- **Alternatives considered**: Separate `frontend/` folder — rejected (extra path churn, no
  second app).

## R2 — Mock data delivery pattern

- **Decision**: Each domain exposes a `@Service()` **mock API** (`*-mock-api.ts`) that returns
  `Promise<T>` after a configurable short delay (`appSettings.mock.loadDelayMs`, default 300).
  Stores call the mock API through `withMethods` / `async load()` like future real APIs. Optional
  `appSettings.mock.simulateSectionErrors: string[]` forces named sections to fail for SC-002
  testing.
- **Rationale**: Exercises loading/error/refresh UX (FR-003, FR-004) without HttpClient or
  backend; swap mock API for HTTP API later without changing store shape or components.
- **Alternatives considered**: Static JSON in `assets/` only — rejected (harder to vary
  empty/error paths; constitution prefers factories in TypeScript). Inline arrays in components —
  rejected (violates layering and testability).

## R3 — Domain vs feature boundaries (resolves constitution TODO)

- **Decision**:

  | Layer                                                                 | Slice                                                               | Responsibility |
  | --------------------------------------------------------------------- | ------------------------------------------------------------------- | -------------- |
  | `domains/calendar`                                                    | Calendar event model, Zod schema, factory, mock API, root store     |
  | `domains/task`                                                        | Task model, mock API, root store (tasks feature + home summary)     |
  | `domains/reminder`                                                    | Reminder model, mock API, root store                                |
  | `domains/weather`                                                     | Weather snapshot, mock API, root store                              |
  | `domains/news`                                                        | News item, mock API, root store                                     |
  | `domains/market`                                                      | Stock quote, mock API, root store                                   |
  | `domains/automation`                                                  | Automation run, mock API, root store                                |
  | `features/home`                                                       | Home page composing domain store signals (smart page)               |
  | `features/{calendar,tasks,reminders,weather,news,stocks,automations}` | Section routes, full views, refresh                                 |
  | `shared/ui`                                                           | `section-card`, `empty-state`, `async-region` (loading/error shell) |
  | `layout/main`                                                         | Shell, nav, lazy children                                           |

  Features do not import sibling features; home imports only `@domains/*`, `@shared/*`, `@core/*`.

- **Rationale**: Spec requires seven sections plus home; shared entities belong in domains when
  two consumers exist (home + section feature).
- **Alternatives considered**: Single `domains/dashboard` blob — rejected (violates narrowest
  layer and lazy feature isolation).

## R4 — Backend integration in MVP

- **Decision**: No calls to `http://localhost:5187` for dashboard section data in v1. Still ship
  `core/settings` with `apiBaseUrl` in `appSettings.json` for future work and constitution
  compliance. No `authInterceptor` in v1.
- **Rationale**: Spec FR-007; constitution interim auth posture.
- **Alternatives considered**: Hit backend with fallback mocks — rejected (scope creep, needs
  contracts not built yet).

## R5 — Home summary limits

- **Decision**: Home shows at most **3** upcoming calendar events and **5** open tasks (spec
  edge case); remaining items link to full section routes.
- **Rationale**: Matches SC-001 usability script and edge-case note in spec.
- **Alternatives considered**: Scrollable unlimited list on home — rejected (cluttered MVP).

## R6 — Testing strategy for mock layer

- **Decision**: Factories for every domain model; store specs mock `*MockApi` with `useValue`;
  component specs use `setInput` and DOM assertions. One store spec per domain covers load success,
  load failure, and refresh.
- **Rationale**: Constitution Principle X; branch coverage on loading/error paths.
- **Alternatives considered**: E2E-only validation — insufficient for constitution unit-test gate.

## R7 — Component unit tests (Principle X)

- **Decision**: Every smart page and presentational widget with template branches (`@if`, `@for`,
  `@empty`, error/empty/loading paths) gets a colocated `.spec.ts` using factories,
  `setInput`, and DOM assertions; not store specs alone.
- **Rationale**: Constitution Principle X (NON-NEGOTIABLE); `/speckit-analyze` flagged gap vs
  store-only tasks — implement via expanded `tasks.md` before `/speckit-implement`.
- **Alternatives considered**: Test only SignalStores — rejected (templates encode FR-003/FR-004
  behavior).
