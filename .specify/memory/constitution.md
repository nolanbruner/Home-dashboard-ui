<!--
Sync Impact Report (remove before commit)
- Version change: template placeholders → 1.0.0
- Added: Full Angular SPA governance adapted from Texas Roadhouse team standard v1.3.0
- Removed: Generic Spec Kit placeholder principles (replaced by project principles I–XI)
- Deferred TODOs: DOMAINS_AND_FEATURES, HOSTING, CI_PLATFORM
-->

# Speckit-Test-ui Constitution

Speckit-Test-ui is a personal home dashboard Angular 22 single-page application. It aggregates
everything relevant to the maintainer's day: news, stocks, calendar, tasks, reminders, weather,
and automation status. The UI uses NgRx SignalStore, PrimeNG, and Tailwind CSS and calls the
team-owned backend at `http://localhost:5187` (configured at runtime, not in `environment.ts`).

## Core Principles

### I. Feature-Based Architecture

- Code under `src/app/` MUST be organized in five layers:
  - `core/` — infrastructure only, grouped by concern (settings, auth, http, observability,
    realtime, device, theme). It MUST NOT contain business rules.
  - `shared/` — domain-free reusable code: presentational UI (`ui/`), directives, pipes, and
    pure functions (`lib/`).
  - `domains/<domain>/` — business models, API services, root stores, event handlers, and pure
    domain logic used by two or more features.
  - `features/<feature>/` — vertical slices that own their routes, pages, components, dialogs,
    guards, feature stores, view models, and feature logic.
  - `layout/` — application shells that compose features through lazy routes.
- Dependencies MUST flow one way: `layout` → `features` → `domains` → `core` / `shared`, and
  `core` → `shared`. `shared` MUST NOT import app code, `core` MUST NOT import `domains`,
  `features`, or `layout`, and a feature MUST NOT import another feature. Imports outside the
  current slice MUST use the `@core`, `@shared`, `@domains`, and `@features` path aliases, and
  ESLint MUST enforce the direction.
- Code MUST live in the narrowest layer that uses it. Dashboard widgets that belong to one
  feature stay in that feature; shared concepts (for example a unified task model used by tasks
  and reminders) move to `domains/` when a second feature needs them. Generic code moves to
  `shared/`. Code MUST NOT be promoted speculatively.
- App-level type folders (`models/`, `store/`, `services/`, `apis/`, `constants/`, `enums/`,
  `utils/`, `helpers/`) MUST NOT be created. Constants, union types, and `as const` objects live
  beside the code that owns them.
- Every feature MUST be lazy loaded through its routes (`loadComponent` / `loadChildren`).
- Only standalone components, directives, and pipes MUST be used; NgModules MUST NOT be added.
- Components MUST be small and follow the smart / presentational split:
  - **Smart (container) components** live in a feature's `pages/` (routed) or `dialogs/`
    (overlays). They inject stores and services, read state, call store methods, and compose
    presentational components. They hold minimal markup and no styling logic.
  - **Presentational (dumb) components** live in a feature's `components/` or in `shared/ui/`.
    They receive data only through `input()` / `model()` and report user intent only through
    `output()`. They MUST NOT inject stores, API services, the router, or `HttpClient`.
  - A component SHOULD stay under ~150 lines of TypeScript and ~80 lines of template; larger
    components MUST be split.
- Business rules, mapping, and validation MUST live in pure functions, stores, or services, not
  in components or templates.
- **Rationale:** A dashboard is many independent widgets. Vertical feature slices keep news,
  weather, and automations from entangling while shared domain code prevents duplication.

Domain and feature boundaries are not finalized. Until `DOMAINS_AND_FEATURES` is defined, new
code MUST still obey layer rules; provisional slice names MUST be recorded in the feature spec
and reconciled when domains are approved.

### II. Code Quality and Angular Style Guide

- Code MUST follow the Angular coding style guide:
  - hyphenated file names that match the identifier (`task-list.ts` exports `TaskList`), with
    the TypeScript, template, styles, and `.spec.ts` sharing the same base name and folder;
  - one concept per file; avoid generic files such as `utils.ts`, `helpers.ts`, or `common.ts`;
  - `inject()` instead of constructor parameter injection;
  - Angular-specific members grouped before methods;
  - `protected` for members used only by the template, `readonly` for `input`, `model`,
    `output`, and query properties;
  - `class` / `style` bindings instead of `NgClass` / `NgStyle`;
  - event handlers named for what they do (`refreshWeather()`, not `handleClick()`);
  - lifecycle hooks that only call well-named methods, with their lifecycle interfaces
    implemented;
  - complex template expressions moved into `computed()` signals.
- Selectors MUST use the `test` prefix (for example `test-task-list`, `testWeatherCard`).
- TypeScript MUST be strict (`strict`, `noImplicitOverride`, `noImplicitReturns`,
  `noPropertyAccessFromIndexSignature`) with Angular `strictTemplates`. `any`, non-null
  assertions in templates, and `@ts-ignore` MUST NOT be used; `unknown` with narrowing is used
  instead.
- Prettier (`printWidth` 90) MUST format all code and ESLint with angular-eslint MUST pass with
  no warnings. Rules MUST NOT be disabled inline without a justification comment.
- String literals shared across files (routes, storage keys, error codes, event names) MUST live
  in typed constants.
- **Rationale:** Consistent style keeps AI-assisted and human edits interchangeable and catches
  bugs before they reach the dashboard.

### III. Modern Angular 22 Usage

- The application MUST be zoneless. `zone.js` MUST NOT be a dependency or polyfill,
  `provideZoneChangeDetection` MUST NOT be used, and code MUST NOT depend on
  `NgZone.onStable`, `onMicrotaskEmpty`, `onUnstable`, or `isStable` (use `afterNextRender` /
  `afterEveryRender`).
- Components MUST use the default `OnPush` change detection; `ChangeDetectionStrategy.Eager`
  MUST NOT be used. State read by templates MUST be signals, and state MUST be updated
  immutably.
- Templates MUST use built-in control flow (`@if`, `@for` with `track`, `@switch`, `@let`,
  `@defer`); `*ngIf`, `*ngFor`, and `*ngSwitch` MUST NOT be used.
- Self-provided root services MUST use `@Service()`; `@Injectable()` is kept for providers that
  need a factory or a non-root scope. Rarely used heavy services SHOULD load with
  `injectAsync()`.
- New forms MUST use Signal Forms (`form()`, `[formField]`, schema validators). Reactive Forms
  are allowed only in existing code or where Signal Forms lack a required capability, which
  MUST be documented. Template-driven forms MUST NOT be used.
- Code MUST account for Angular 22 behavioral changes: `HttpClient` uses `FetchBackend` by
  default (`withXhr()` only for upload progress), router `paramsInheritanceStrategy` defaults to
  `always`, TypeScript 6 is required.
- Experimental and developer-preview APIs MUST NOT be used without an approved exception in
  Principle XI; angular-eslint `no-experimental` and `no-developer-preview` enforce this.
- **Rationale:** Zoneless signals match live-updating dashboard tiles without unnecessary change
  detection cost.

### IV. Signals First, RxJS at the Edges

- Signals MUST be the default reactive primitive: `signal`, `computed`, `linkedSignal`, `input`,
  `model`, `output`, `resource`, and `httpResource`. The experimental `debounced()` MUST NOT be
  used until stable or approved in Principle XI; debounce with RxJS at the edge instead.
- RxJS MUST be limited to genuine streams (WebSockets, SignalR, debounced input, multi-event
  pipelines) and to the `HttpClient` boundary. Observables MUST be converted to signals or
  promises at the boundary and MUST NOT leak into templates or presentational components.
- Components MUST NOT call `subscribe()`. Subscriptions that are unavoidable MUST live in a
  store or service and end with `takeUntilDestroyed`.
- `effect()` MUST be used only for side effects that leave the signal graph (DOM, storage,
  logging, analytics); it MUST NOT set signals that `computed` or `linkedSignal` can derive.
- **Rationale:** Dashboard widgets mix polling and push updates; signals keep the UI predictable.

### V. State Management with NgRx SignalStore

- Shared and feature state MUST use NgRx SignalStore (`@ngrx/signals`). Classic `@ngrx/store`,
  `ComponentStore`, and hand-written `BehaviorSubject` stores MUST NOT be used.
- Stores MUST be named `<Name>Store` in `<name>-store.ts`. Cross-feature dashboard state (for
  example tasks visible on the home layout) lives in `domains/`; widget-only state stays in the
  feature store provided on the route or smart page.
- Store state MUST stay protected; changes happen only through store methods using immutable
  `patchState`.
- Derived values MUST use `withComputed`; collections MUST use `withEntities`; side effects live
  in `withMethods`; initial loads use `withHooks`.
- Every store MUST expose explicit loading and error state. Errors stored in state MUST be safe,
  user-facing messages, never raw server responses.
- Smart components read store signals and call store methods; presentational components never
  see the store.
- **Rationale:** Each dashboard section owns its state; SignalStore avoids boilerplate while
  keeping widgets testable in isolation.

### VI. Configuration and Startup

- Runtime settings MUST be loaded from `public/appSettings.json` before the application starts,
  using `provideAppInitializer()`. When `isDevMode()` is true, `appSettings.local.json` MUST be
  loaded as well and deep-merged over `appSettings.json`.
- `appSettings.local.json` MUST be listed in `.gitignore`, excluded from production builds, and
  `public/appSettings.local.example.json` MUST commit safe example values (including
  `apiBaseUrl` defaulting to `http://localhost:5187` for local backend development).
- The settings loader MUST bypass HTTP interceptors (`new HttpClient(inject(HttpBackend))`).
  Merged settings MUST be validated against a Zod schema; invalid settings MUST stop startup.
  Settings MUST be exposed read-only through a signal-backed service.
- Deployment MUST replace `appSettings.json` per environment; Angular `environment.ts` files
  MUST NOT hold environment-specific values.
- Settings files are public. They MUST NOT contain secrets, keys, or connection strings.
- **Rationale:** The dashboard talks to different backends per environment without rebuilding.

### VII. Security and Privacy

- The SPA is a public client: it MUST NOT contain secrets.
- **Authentication (interim):** `AUTH_PROVIDER` is not configured. Until a provider is chosen and
  documented in an amendment, the app MUST NOT implement OAuth/OIDC flows, MUST NOT attach
  bearer tokens, and MUST NOT store credentials in browser storage. HTTP calls to
  `http://localhost:5187` and configured API origins use only what the backend requires today.
  When authentication is added, it MUST use authorization code flow with PKCE; access tokens MUST
  attach only to configured API origins via an interceptor and MUST NOT live in `localStorage`.
- Angular's built-in sanitization MUST NOT be bypassed (`bypassSecurityTrust*`) without reviewed
  justification. Untrusted HTML (for example full news article bodies) MUST NOT be bound to
  `[innerHTML]` without a documented sanitization strategy.
- Route guards MUST be treated as UX only; authorization is enforced by the backend.
- Data entering the app from outside its code MUST be validated at runtime with Zod before use
  (settings, storage, route and query parameters). Types MUST be derived with `z.infer`.
- Responses from third-party APIs (news, market data) SHOULD be validated with Zod; team-owned
  API responses at `http://localhost:5187` MAY be validated and SHOULD be for critical widgets.
- Zod MUST be the only schema validation library.
- Tokens, credentials, and raw server error details MUST NOT be logged or shown to users.
- Production builds MUST be served with a Content Security Policy and without publicly exposed
  source maps.
- **Rationale:** A personal dashboard still loads untrusted feeds; validation and no secrets in
  the client reduce risk before auth is introduced.

### VIII. UI Design System: Tailwind CSS and PrimeNG

- Design tokens MUST follow primitive → semantic → component tiers; templates MUST use semantic
  tokens, not raw palette utilities.
- PrimeNG theme preset design tokens MUST be the single source of truth; Tailwind reads them
  through `tailwindcss-primeui`.
- Color, spacing, typography, and accessibility rules from the team standard apply: 60-30-10
  hierarchy, paired foreground tokens, 4px/8px grid, WCAG AA contrast, `tabular-nums` on
  prices and timers, semantic HTML, parent-driven `gap-*` layout.
- CSS layer order MUST be `theme, base, primeng, components, utilities`. PrimeNG MUST NOT be
  overridden with deep selectors.
- Component CSS files SHOULD stay empty. Every interactive element MUST be keyboard accessible
  with a visible focus ring and an accessible name.
- **Rationale:** A dense dashboard stays readable and consistent across widgets.

### IX. Error Handling and Observability

- `provideBrowserGlobalErrorListeners()` and a global `ErrorHandler` MUST catch unexpected
  errors. **Telemetry (interim):** `TELEMETRY_BACKEND` is not configured. Until it is, the
  handler MUST log diagnostics only in non-production builds, MUST NOT include PII, and MUST
  surface user-safe failure states in the UI. When telemetry is added, the same handler MUST
  forward scrubbed errors to the configured backend.
- HTTP failures MUST be translated once, in an interceptor or API service, from RFC 9457 Problem
  Details (when the backend provides them) into typed, user-safe errors. Components MUST NOT
  parse `HttpErrorResponse`.
- Every async widget MUST render explicit loading, empty, and error states, with retry where
  the operation can be retried.
- **Rationale:** Partial backend outages must not blank the whole dashboard.

### X. Unit Testing (NON-NEGOTIABLE)

- Unit tests MUST use Vitest through `ng test` with jsdom. Karma, Jasmine, and Jest MUST NOT be
  used.
- Every artifact with a decision branch MUST have a `.spec.ts` beside it that covers every
  branch. Branchless code MUST NOT get tests that only restate the implementation.
- Mock data MUST come from test data factories with `Partial<T>` overrides; raw model literals
  MUST NOT appear in `.spec.ts` files.
- Tests MUST be deterministic and isolated; `fakeAsync` / `waitForAsync` MUST NOT be used.
- **Rationale:** Widgets have many edge cases (empty feeds, market halt, offline weather).

### XI. Dependency and Build Discipline

- Only the latest stable npm packages MUST be used; prerelease versions are prohibited unless
  approved below. All `@angular/*` packages MUST share one version; PrimeNG and NgRx MUST match
  the Angular major.
- Existing packages and Angular features MUST be preferred over new dependencies.
- `package-lock.json` MUST be committed; CI MUST install with `npm ci`.
- Production builds MUST pass configured bundle budgets; budgets MUST NOT be raised without
  justification.
- Approved prerelease or experimental exceptions:
  - None.
- Approved version holdbacks:
  - None.

## Technology and Delivery Constraints

- **Stack:** Angular 22 (zoneless, standalone, signals), TypeScript 6, NgRx SignalStore, Zod 4,
  PrimeNG with `@primeuix/themes`, Tailwind CSS 4 with `tailwindcss-primeui`, Vitest, ESLint
  (angular-eslint), Prettier. No additional workload libraries are approved yet.
- **Backend:** HTTP API at `http://localhost:5187` (default local); base URL comes from
  `appSettings.json`.
- **Integrations (planned):** News, market data, calendar, tasks, reminders, weather, and
  automation status via the team backend and/or third-party APIs as specified per feature.
  Concrete domain names: TODO(DOMAINS_AND_FEATURES) — define `domains/` and `features/` slices
  in the first implementation spec.
- Node.js MUST be a version supported by the current Angular CLI and pinned in `.nvmrc` and
  `engines`.
- **Hosting:** TODO(HOSTING) — static SPA deployment target (for example Azure Static Web Apps or
  similar) MUST be recorded before production release.
- **CI:** TODO(CI_PLATFORM) — pipelines MUST run `npm ci`, Prettier check, `ng lint`,
  `ng test` with coverage, and production `ng build` before merge. Until CI exists, the same
  commands MUST pass locally before every commit.
- Detailed implementation conventions live in `.github/copilot-instructions.md`.

## Development Workflow and Quality Gates

- This repository uses the Spec Kit workflow; implementation MUST follow tasks from
  `/speckit-implement`.
- Every spec, plan, and task list MUST include a constitution compliance check.
- Planning documents outside Spec Kit MUST live under `.planning/` with a `README.md` index.
- Routine implementation choices MUST NOT trigger questions; ask only for genuine conflicts,
  review gates, or blocking plan issues.
- Lint, format check, unit tests, and production build MUST pass before merge. Failed validation
  MUST NOT be hidden.
- Pushing to remote, deploying, and running CI/CD pipelines are reserved for the maintainer.
  AI-assisted work stops at local commits and local validation.
- Agent collaboration rules in `AGENTS.md` MUST be followed when that file is present.

## Governance

- This constitution is the highest authority for architecture, state management, security, UI
  design, testing, and quality for Speckit-Test-ui.
- **Based on the Texas Roadhouse Angular SPA team standard v1.3.0.**
- `.github/copilot-instructions.md` holds detailed conventions; it MUST stay consistent with and
  MUST NOT weaken this constitution.
- Amendments require maintainer approval, documented rationale and impact, and a semantic version
  bump: MAJOR for a principle removed or redefined, MINOR for a principle added or expanded,
  PATCH for clarification.
- Compliance MUST be reviewed in every spec, plan, task list, and pull request.
- **Approved deviations:** None at ratification. Interim posture for authentication and telemetry
  is defined in Principles VII and IX and MUST be replaced with full provider integration via
  amendment when `AUTH_PROVIDER` and `TELEMETRY_BACKEND` are set.

**Version**: 1.0.0 | **Ratified**: 2026-12-05 | **Last Amended**: 2026-12-05
