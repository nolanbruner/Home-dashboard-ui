---
description: 'Task list for Personal Home Dashboard MVP (mock data)'
---

# Tasks: Personal Home Dashboard

**Input**: `specs/001-home-dashboard/` (plan.md, spec.md, research.md, data-model.md, contracts/)

**Prerequisites**: plan.md, spec.md; architect plan review as required by team tier

**Tests**: Constitution Principle X — domain store specs (research.md R6) **and** component
`.spec.ts` for branched templates (research.md R7; plan.md Implementation Phase 7).

**Organization**: Phases follow user stories P1 → P2 → P3, then UI tests, then polish.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Greenfield Angular 22 SPA at repository root (research.md R1)

- [x] T001 Scaffold Angular 22 zoneless app at repo root (`angular.json`, `package.json`, `src/app/app.config.ts`) per plan.md Project Structure
- [x] T002 [P] Configure Tailwind 4 in `.postcssrc.json` and `src/styles.css` layer order (plan.md; constitution Principle VIII)
- [x] T003 [P] Add PrimeNG preset in `src/app/core/theme/app-preset.ts` and `providePrimeNG` in `src/app/app.config.ts`
- [x] T004 [P] Configure `tsconfig.json` path aliases and `eslint.config.js` layer boundaries (plan.md Technical Context)
- [x] T005 [P] Add `.nvmrc`, `package.json` `engines`, and `.prettierrc` (`printWidth` 90)
- [x] T006 [P] Add `public/appSettings.json` and `public/appSettings.local.example.json` with `apiBaseUrl` and `featureFlags` (spec.md Assumptions)

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Settings, shell, shared async UI — blocks all user stories (plan.md Implementation Phases 1–2)

**Checkpoint**: Foundation ready before user story work

- [x] T007 Extend `appSettingsSchema` in `src/app/core/settings/app-settings.ts` for `mock.loadDelayMs`, `mock.simulateSectionErrors`, `featureFlags.show*` (data-model.md App settings extension)
- [x] T008 Implement `AppSettingsStore` load/merge in `src/app/core/settings/app-settings-store.ts` (research.md R2)
- [x] T009 [P] Add `GlobalErrorHandler` stub in `src/app/core/observability/global-error-handler.ts` (plan.md Implementation Phase 8)
- [x] T010 [P] Add `problem-details-interceptor.ts` stub in `src/app/core/http/` (no section HTTP in v1; research.md R4)
- [x] T011 [P] Create `async-region` in `src/app/shared/ui/async-region/` with `async-region.spec.ts` (loading/error/retry branches; `contracts/ui-view-contract.md`)
- [x] T012 [P] Create `empty-state` in `src/app/shared/ui/empty-state/` with `empty-state.spec.ts`
- [x] T013 [P] Create `section-card` in `src/app/shared/ui/section-card/` with `section-card.spec.ts`
- [x] T014 Implement `MainLayout` in `src/app/layout/main/` — primary nav, single-owner app only (spec.md FR-006); desktop-first layout without horizontal scroll for core nav (spec.md Edge Cases)
- [x] T015 Register `provideAppInitializer` for settings and base lazy `app.routes.ts` shell in `src/app/app.config.ts` / `src/app/app.routes.ts`
- [x] T016 Implement mock failure helper using keys from `contracts/mock-section-keys.md` in `src/app/core/settings/` or `src/app/shared/lib/`

## Phase 3: User Story 1 — Morning at-a-glance (Priority: P1) MVP

**Goal**: Home summarizes calendar, tasks, weather, automation with mock data (spec.md User Story 1; FR-001)

**Independent Test**: Open `/` — summaries visible; one failing section does not blank others (spec.md SC-002; quickstart.md §3)

### Implementation for User Story 1

- [x] T017 [P] [US1] Add `calendar.schema.ts` (all `data-model.md` CalendarEvent fields: id, title, startsAt, endsAt, location, sourceLabel), `calendar.ts`, `calendar.factory.ts` in `src/app/domains/calendar/`
- [x] T018 [P] [US1] Add `calendar-mock-api.ts`, `calendar-store.ts`, `calendar-store.spec.ts` in `src/app/domains/calendar/` (data-model.md store `loading`, `error`)
- [x] T019 [P] [US1] Add `task.schema.ts` (data-model.md Task.id, Task.title, Task.status, Task.dueDate, Task.priority), factory, `task-mock-api.ts`, `task-store.ts`, `task-store.spec.ts` in `src/app/domains/task/`
- [x] T020 [P] [US1] Add weather domain in `src/app/domains/weather/` — full `WeatherSnapshot` schema (locationLabel, summary, temperatureF, forecastHighF, forecastLowF, observedAt); store sets `lastUpdatedAt` (data-model.md; FR-005)
- [x] T021 [P] [US1] Add automation domain in `src/app/domains/automation/` — full `AutomationRun` schema (id, name, lastRunAt, outcome, detailMessage); store `lastUpdatedAt`; UI copy distinguishes `unknown` vs `failure` (data-model.md; spec.md Edge Cases)
- [x] T022 [US1] Implement `home-page` in `src/app/features/home/pages/home-page/` — domain stores, `async-region` per summary with **Retry** calling store `load()` (spec.md FR-004; `contracts/ui-view-contract.md`); cap 3 calendar / 5 open tasks (research.md R5)
- [x] T023 [P] [US1] Add summary components under `src/app/features/home/components/` (calendar, tasks, weather, automation) each with colocated `.spec.ts`
- [x] T024 [US1] Add `features/home` default route in `src/app/app.routes.ts`; selectors use `test` prefix (constitution Principle II)

**Checkpoint**: US1 demoable — home-only MVP

---

## Phase 4: User Story 2 — Drill into a day area (Priority: P2)

**Goal**: Full section views with refresh for calendar, tasks, reminders, weather, automations (spec.md User Story 2; FR-002 partial)

**Independent Test**: Nav to section and back home in ≤2 actions (spec.md SC-003); on `/weather`, refresh shows loading then updated time (spec.md SC-004; quickstart.md §3)

### Implementation for User Story 2

- [x] T025 [P] [US2] Add `reminder.schema.ts` (data-model.md Reminder.id, Reminder.message, Reminder.triggerAt, Reminder.status), factory, mock API, store, `reminder-store.spec.ts` in `src/app/domains/reminder/` (FR-008 read-only)
- [x] T026 [P] [US2] Feature calendar page in `src/app/features/calendar/pages/calendar-page/` with refresh wired to `CalendarStore`
- [x] T027 [P] [US2] Feature tasks read-only list in `src/app/features/tasks/pages/tasks-page/` (FR-008; no mutation controls)
- [x] T028 [P] [US2] Feature reminders read-only list in `src/app/features/reminders/pages/reminders-page/` (FR-008)
- [x] T029 [P] [US2] Feature weather page in `src/app/features/weather/pages/weather-page/` with refresh and displayed `lastUpdatedAt` (FR-005)
- [x] T030 [P] [US2] Feature automations page in `src/app/features/automations/pages/automations-page/` with refresh and displayed `lastUpdatedAt` (FR-005)
- [x] T031 [US2] Wire lazy `loadChildren` for calendar, tasks, reminders, weather, automations in `src/app/app.routes.ts`

**Checkpoint**: US1 + US2 navigation and section refresh work

---

## Phase 5: User Story 3 — Markets and news awareness (Priority: P3)

**Goal**: News headlines and stock watchlist mock views (spec.md User Story 3)

**Independent Test**: `/news` and `/stocks` lists render; empty watchlist shows guidance (spec.md User Story 3 scenario 2)

### Implementation for User Story 3

- [x] T032 [P] [US3] Add news domain in `src/app/domains/news/` — full `NewsItem` schema (id, headline, source, publishedAt, articleUrl); mock API, store, spec
- [x] T033 [P] [US3] Add market domain in `src/app/domains/market/` — full `StockQuote` schema (symbol, price, changePercent, quotedAt); store `lastUpdatedAt` (FR-005)
- [x] T034 [P] [US3] Feature `news` page in `src/app/features/news/pages/news-page/`
- [x] T035 [P] [US3] Feature `stocks` page in `src/app/features/stocks/pages/stocks-page/` with `tabular-nums` and **empty watchlist** empty-state (spec.md User Story 3)
- [x] T036 [US3] Add lazy routes `news` and `stocks` in `src/app/app.routes.ts`

**Checkpoint**: All FR-002 sections navigable with mock data

---

## Phase 6: UI unit tests (research.md R7)

**Purpose**: Satisfy constitution Principle X for smart pages not fully covered above (plan.md Implementation Phase 7)

- [x] T037 [US1] Add `home-page.spec.ts` in `src/app/features/home/pages/home-page/` — loading, error+retry, empty regions (FR-003, FR-004)
- [x] T038 [P] [US2] Add `calendar-page.spec.ts`, `tasks-page.spec.ts`, `reminders-page.spec.ts` under respective `src/app/features/*/pages/`
- [x] T039 [P] [US2] Add `weather-page.spec.ts` and `automations-page.spec.ts` — include refresh/`lastUpdatedAt` paths (FR-005)
- [x] T040 [P] [US3] Add `news-page.spec.ts` and `stocks-page.spec.ts` — include empty watchlist branch (spec.md User Story 3)

**Checkpoint**: `ng test` covers store + UI branches for async states

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Feature flags, validation gates (plan.md Implementation Phase 8)

- [x] T041 [P] Honor `featureFlags.show*` to hide nav routes in `src/app/layout/main/main-layout.ts` (data-model.md featureFlags)
- [x] T042 [P] Optional `@defer` on lower-priority home tiles in `src/app/features/home/pages/home-page/home-page.html` if bundle warning (plan.md Performance Goals)
- [x] T043 Run `quickstart.md` checks (SC-001, SC-002, SC-003, SC-004, FR-003, FR-008) and document in `specs/001-home-dashboard/quickstart.md` Notes
- [x] T044 Run `npm ci`, `prettier --check`, `ng lint`, `ng test --watch=false`, `ng build` per constitution Development Workflow
- [x] T045 Add constitution compliance note to PR description referencing plan.md Constitution Check (Principles I–XI including X via T011–T013, T023, T037–T040)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1** → **Phase 2** → **Phases 3–5** → **Phase 6 (UI tests)** → **Phase 7 (Polish)**

### User Story Dependencies

- **US1**: After Phase 2
- **US2**: After Phase 2; reuses US1 domains + reminder domain
- **US3**: After Phase 2; shares layout only with US2

### Parallel Opportunities

- Phase 1: T002–T006 after T001
- Phase 2: T009–T013 parallel; T007–T008 first
- US1: T017–T021 parallel; T023 parallel after T022 scaffold
- US2: T025–T030 parallel; T031 after pages exist
- US3: T032–T035 parallel; T036 last
- Phase 6: T038–T040 parallel after corresponding pages exist

### Parallel Example: User Story 1

```bash
# After T016: T017, T019, T020, T021 in parallel → T022 home-page → T023 summaries → T037 home-page.spec
```

---

## Implementation Strategy

### MVP First (User Story 1)

1. Phases 1–2
2. Phase 3 (US1)
3. Phase 6: T037 (and T023 component specs)
4. **STOP**: quickstart SC-001 / SC-002

### Incremental Delivery

1. Phase 4 + T038–T039
2. Phase 5 + T040
3. Phase 7 before merge

---

## Constitution Compliance (plan.md)

- Mock-only FR-007, SignalStore, layer aliases, Vitest on stores **and** UI (T011–T013, T017–T021, T023, T037–T040); verify in T044–T045.

## Phase 8: Convergence

**Purpose**: Close gaps found by `/speckit-converge` (2026-12-05) between spec/plan/tasks and current code.

- [x] T046 Expand `home-page.spec.ts` to cover loading, error with **Retry**, and empty-region branches per T037 (`FR-003`, `FR-004`, `US1/AC2–AC3`) (partial)
- [x] T047 Add `@defer` on lower-priority home summary tiles in `home-page.html` now that production build exceeds initial bundle budget per T042 / plan.md Performance Goals (partial)
- [x] T048 Document `primeUiLicense` in `data-model.md` and `quickstart.md` §2; ensure deploy docs mention `appSettings.local.json` for Community key per plan VI / PrimeNG 22 (partial)
- [x] T049 Add mock-config path for empty stocks watchlist (e.g. `mock.emptyStocksWatchlist` in settings + `MarketMockApi`) so US3 empty-state is demoable at runtime per `US3/AC2` (partial)
- [x] T050 Exclude `appSettings.local.json` from production `angular.json` assets; keep example file only per `.github/copilot-instructions.md` (partial)
- [x] T051 Remove unused CLI `src/app/app.html` (and `app.css` if unused) after bootstrap uses inline template in `app.ts` (unrequested)
