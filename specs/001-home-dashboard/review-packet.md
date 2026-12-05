# Plan Review Packet — Personal Home Dashboard

**Feature:** `001-home-dashboard` / `development/001-home-dashboard`  
**Work item:** AB#&lt;number&gt; | **Tier:** &lt;2 | 3&gt; | **Developer:** &lt;Name&gt; | **Buddy:** &lt;Name&gt; | **Date:** 2026-12-05

**Read:** constitution, spec.md, plan.md, research.md, data-model.md, contracts/* | **Missing:** `decisions.md`

## What and why (spec.md)

- Personal home dashboard for one maintainer: news, stocks, calendar, tasks, reminders, weather, automations (spec.md Input).
- P1: morning at-a-glance home summary without multiple tools (User Story 1).
- v1 MVP: all sections with mock data only; live `http://localhost:5187` out of scope (Clarifications 2026-12-05; FR-007).

## Approach (plan.md, research.md)

- Greenfield Angular 22 zoneless SPA at repo root; lazy features + seven domain root stores (plan.md Summary; research.md R1, R3).
- Domain `*-mock-api.ts` → `Promise` + delay via `appSettings.mock` (research.md R2; data-model.md App settings).
- Home caps: 3 calendar / 5 open tasks (research.md R5; spec.md Edge Cases).
- No section HTTP or `authInterceptor` in v1; settings still ship `apiBaseUrl` (research.md R4; plan.md Constraints).
- `shared/ui` + `ui-view-contract.md` for async states; optional `@defer` (plan.md Performance).

## Decisions for architect (decisions.md)

- **None listed** — file missing. Clarifications in spec.md (mock MVP, single owner, read-only tasks) are **not** in decisions.md.
- Research R1–R6 recorded only in research.md/plan.md — **not** in decisions.md (gap).

## Constitution Check (plan.md § Constitution Check)

- **All pass** per plan.md table (Principles I–XI); no Complexity Tracking violations (plan.md).
- **Flags:** constitution `TODO(DOMAINS_AND_FEATURES)` vs research R3 slices; intro backend vs FR-007 mock-only (not a logged deviation).

## New or changed

- **Packages:** plan.md lists Angular 22, TS 6, `@ngrx/signals`, zod 4, primeng 22, Tailwind 4 stack — greenfield scaffold; no lockfile versions in artifacts.
- **Azure:** none (constitution HOSTING/CI still TODO).
- **Contracts:** `contracts/future-http-api.md` informative post-MVP GET paths; v1 UI contract in `ui-view-contract.md`; mock keys in `mock-section-keys.md`.
- **Data model:** seven entities + store view fields + `appSettings.mock` (data-model.md) — new in-memory only.

## Risks

| Risk                               | Mitigation (from artifacts)                        |
| ---------------------------------- | -------------------------------------------------- |
| Bundle size (8 routes/widgets)     | Lazy routes; `@defer`; default budgets (plan.md)   |
| Mock ≠ future HTTP shapes          | Mirror method names per future-http-api.md         |
| Section error isolation            | `simulateSectionErrors`; SC-002 / ui-view-contract |
| `unknown` vs `failure` automations | data-model.md UX rule; spec Edge Cases             |
| No decisions.md audit trail        | Team: add decisions.md before implement            |

## Tests

- **Unit:** Vitest/jsdom; domain factories; store specs load/ fail/ refresh (research.md R6; plan.md Testing; constitution Principle X).
- **Outside unit:** quickstart.md manual SC-001/003/004, FR-003/008; `ng lint` / `ng build` gates (quickstart §1–3).

## Out of scope (spec.md, research.md R4)

- Live backend/external feeds; auth; task/reminder writes (FR-007, FR-008); dedicated mobile (Assumptions); E2E-only strategy (research.md R6 rejected).

## Approval

**Approved by:** ____ **Date:** ____ **Conditions:** ____
