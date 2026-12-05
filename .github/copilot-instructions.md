# Copilot Instructions — Speckit-Test-ui (Angular SPA)

Speckit-Test-ui is a personal home dashboard: news, stocks, calendar, tasks, reminders,
weather, and automation status in one Angular 22 SPA. The app is zoneless, standalone,
signal-first, uses NgRx SignalStore, PrimeNG, and Tailwind CSS 4, and calls the backend at
`http://localhost:5187` through runtime settings. Spec Kit drives delivery;
`.specify/memory/constitution.md` is the source of truth and wins on any conflict with this
file.

References: [Angular style guide](https://angular.dev/style-guide),
[Angular AI design patterns](https://angular.dev/ai/design-patterns),
[zoneless guide](https://angular.dev/guide/zoneless),
[NgRx SignalStore](https://ngrx.io/guide/signals),
[PrimeNG + Tailwind](https://primeng.org/tailwind).

## Workflow

- Follow tasks from `/speckit-implement` and agent roles in `AGENTS.md` when present.
- Do not prompt for routine choices; ask only for genuine conflicts, review gates, or blocking
  plan issues.
- Escalate security, new packages, API contracts, data model changes, and constitution
  deviations in `specs/<feature>/decisions.md` as `escalated` or `[NEEDS CLARIFICATION]`.
- Never push, deploy, or run remote CI; stop at local commits and local validation.
- Never hide failed or skipped validation.

## Project Setup (Angular 22)

The Angular application is not scaffolded in this repository yet. When creating it:

- Node.js `^22.22.3 || ^24.15.0 || >=26`. Pin in `.nvmrc` and `package.json` `engines`.
- Scaffold:

  ```bash
  npx @angular/cli@latest new speckit-test-ui --style=css --ssr=false
  npm install @ngrx/signals zod primeng @primeuix/themes primeicons
  npm install tailwindcss @tailwindcss/postcss postcss tailwindcss-primeui
  npx ng add angular-eslint
  ```

- Keep every `@angular/*` package on the same 22.x version; match `@ngrx/signals` and
  `primeng` majors to Angular.
- **Zoneless:** no `zone.js` in `package.json` or `angular.json` polyfills.
- **Tests:** `"builder": "@angular/build:unit-test"` in `angular.json`.
- **Production assets** exclude `public/appSettings.local.json`; commit
  `public/appSettings.local.example.json`.
- **ESLint selector prefix:** `test` (matches `APP_PREFIX`).
- **Path aliases** in `tsconfig.json`:

  ```json
  "paths": {
    "@core/*": ["./src/app/core/*"],
    "@shared/*": ["./src/app/shared/*"],
    "@domains/*": ["./src/app/domains/*"],
    "@features/*": ["./src/app/features/*"]
  }
  ```

### `appSettings.json`

Default deployed shape (no secrets):

```json
{
  "apiBaseUrl": "http://localhost:5187",
  "featureFlags": {
    "showNews": true,
    "showStocks": true,
    "showCalendar": true,
    "showTasks": true,
    "showReminders": true,
    "showWeather": true,
    "showAutomations": true
  }
}
```

Validate with Zod in `core/settings/app-settings.ts`; derive `AppSettings` with `z.infer`.
Developers override via git-ignored `public/appSettings.local.json` (deep-merge in dev only).

### Authentication and telemetry (current project)

- **Auth:** Not configured. Do not add `authInterceptor`, guards that assume tokens, or
  `localStorage` token storage until the constitution is amended with an `AUTH_PROVIDER`.
- **Telemetry:** Not configured. Implement `GlobalErrorHandler` to show safe UI errors; log
  to the console only in dev. Leave a single injection point for a future telemetry service in
  `core/observability/`.

## Formatting, Lint, and Build Commands

Prettier `printWidth` 90; ESLint flat config with angular-eslint strict + template a11y rules.
Enforce layer boundaries with `no-restricted-imports` (see constitution). Selector rules:

- Components: `test-*` kebab-case.
- Directives: `test*` camelCase attribute.

Before every commit (all must pass):

```bash
npm ci
npx prettier --check .
npx ng lint
npx ng test --watch=false
npx ng build
```

## Folder Layout

Five layers under `src/app/`: `layout` → `features` → `domains` → `core` → `shared`.

```text
src/app/
  core/
    settings/
    auth/              # stub until AUTH_PROVIDER; no token logic yet
    http/              # base URL + problem-details interceptors
    observability/
    realtime/          # WebSocket / SignalR for automation status when needed
    device/
    theme/
  shared/ui/           # dashboard chrome: section-card, metric-tile, empty-state
  domains/             # TODO(DOMAINS_AND_FEATURES) — confirm in first spec
    task/              # example: shared task model if tasks + reminders overlap
    weather/
  features/            # one lazy-loaded slice per dashboard area
    home/              # layout overview / widget grid
    news/
    stocks/
    calendar/
    tasks/
    reminders/
    weather/
    automations/
  layout/
    main/              # shell: nav + <router-outlet />
```

**Placement:** Widget code stays in its feature until a second feature needs the same domain
model. Features never import sibling features; coordinate through domain stores or routing.

**Naming:** Kebab-case files (`weather-summary.ts`), factories `*.factory.ts`, specs beside
sources.

### Routes

Lazy-load every dashboard section from the main shell:

```ts
// app.routes.ts (illustrative)
export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layout/main/main-layout').then((m) => m.MainLayout),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('@features/home/pages/home-page/home-page').then((m) => m.HomePage),
      },
      {
        path: 'news',
        loadChildren: () =>
          import('@features/news/news.routes').then((m) => m.newsRoutes),
      },
      {
        path: 'stocks',
        loadChildren: () =>
          import('@features/stocks/stocks.routes').then((m) => m.stocksRoutes),
      },
      // calendar, tasks, reminders, weather, automations — same pattern
    ],
  },
];
```

## Components

### Presentational example (stock tile)

```ts
@Component({
  selector: 'test-stock-tile',
  imports: [CurrencyPipe],
  templateUrl: './stock-tile.html',
})
export class StockTile {
  readonly symbol = input.required<string>();
  readonly price = input.required<number>();
  readonly changePercent = input.required<number>();

  protected readonly changeClass = computed(() =>
    this.changePercent() >= 0 ? 'text-success' : 'text-danger',
  );
}
```

```html
<article
  class="flex flex-col gap-2 rounded-border border border-stroke-subtle bg-surface-card p-4"
>
  <h3 class="text-sm font-medium text-content-muted">{{ symbol() }}</h3>
  <p class="text-2xl font-semibold tabular-nums text-content">{{ price() | currency }}</p>
  <p class="text-sm tabular-nums" [class]="changeClass()">
    {{ changePercent() | number : '1.2-2' }}%
  </p>
</article>
```

### Smart page example (weather)

```ts
@Component({
  selector: 'test-weather-page',
  imports: [Message, ProgressSpinner, WeatherSummary],
  providers: [WeatherStore],
  templateUrl: './weather-page.html',
})
export class WeatherPage {
  protected readonly store = inject(WeatherStore);

  protected refresh(): void {
    void this.store.load();
  }
}
```

```html
<main class="flex min-h-dvh flex-col gap-6 bg-surface-ground p-6 text-content">
  <header class="flex items-center justify-between gap-4">
    <h1 class="text-3xl font-semibold leading-tight">Weather</h1>
    <p-button type="button" label="Refresh" (onClick)="refresh()" />
  </header>
  @if (store.loading()) {
  <p-progressspinner ariaLabel="Loading weather" />
  } @else if (store.error(); as error) {
  <p-message severity="error">{{ error }}</p-message>
  <p-button type="button" label="Retry" (onClick)="refresh()" />
  } @else if (store.current(); as forecast) {
  <test-weather-summary [forecast]="forecast" />
  } @else {
  <p class="text-content-muted">No weather data yet.</p>
  }
</main>
```

Use `@defer` on below-the-fold widgets on the home page to protect initial bundle size.

## Signals, HTTP, and Stores

- API services use `@Service()`, `inject(HttpClient)`, and `firstValueFrom` at the boundary.
- Base URL: `inject(AppSettingsStore).settings.apiBaseUrl` (never hard-code except in tests).
- Problem-details interceptor maps backend errors to `ApiError` with safe messages.

```ts
@Service()
export class TasksApi {
  private readonly http = inject(HttpClient);
  private readonly settings = inject(AppSettingsStore);

  getTasks(): Promise<Task[]> {
    return firstValueFrom(
      this.http.get<Task[]>(`${this.settings.settings.apiBaseUrl}/tasks`),
    );
  }
}
```

SignalStore pattern (loading + safe error):

```ts
export const LOAD_TASKS_FAILED = 'Tasks could not be loaded.';

export const TasksStore = signalStore(
  withState({ loading: false, error: undefined as string | undefined }),
  withEntities<Task>(),
  withMethods((store, api = inject(TasksApi)) => ({
    async load(): Promise<void> {
      patchState(store, { loading: true, error: undefined });
      try {
        const tasks = await api.getTasks();
        patchState(store, setAllEntities(tasks), { loading: false });
      } catch {
        patchState(store, { loading: false, error: LOAD_TASKS_FAILED });
      }
    },
  })),
  withHooks({ onInit: (store) => void store.load() }),
);
```

## Forms

Use Signal Forms for reminders, task filters, and settings panels. Emit submitted values via
`output()` to smart parents.

## Runtime Validation (Zod)

| Data                                 | Validation                             |
| ------------------------------------ | -------------------------------------- |
| `appSettings.json`                   | Required at startup                    |
| `localStorage` / session preferences | Required; invalid → default            |
| Route params                         | Required; invalid → empty or not-found |
| Third-party news/market payloads     | Recommended                            |
| Backend at `localhost:5187`          | Optional; use for critical widgets     |

Use `shared/lib/parse.ts` helpers (`parseOrUndefined`, `parseJsonOrUndefined`). Never `as
Task` on HTTP responses without parsing when validation is required.

## UI: Tailwind + PrimeNG

Follow the three-tier token model in the constitution. `src/styles.css`:

```css
@layer theme, base, primeng, components, utilities;

@import 'tailwindcss';
@import 'tailwindcss-primeui';
@import 'primeicons/primeicons.css';

@custom-variant dark (&:where(.app-dark, .app-dark *));

@theme inline {
  --color-surface-ground: var(--app-surface-ground);
  --color-surface-card: var(--p-content-background);
  --color-content: var(--p-text-color);
  --color-content-muted: var(--p-text-muted-color);
  --color-stroke-subtle: var(--p-content-border-color);
}
```

Define `AppPreset` in `core/theme/app-preset.ts`. No `::ng-deep` or global `.p-*` overrides.

Dashboard layout tips:

- Home page: CSS grid with `gap-6`, each widget in `bg-surface-card` with `p-4` or `p-6`.
- Stocks and timers: always `tabular-nums`.
- Full viewport shell: `min-h-dvh`.

## Unit Testing (Vitest)

- `await fixture.whenStable()` after signal/input changes; no `fakeAsync`.
- Factories: `task.factory.ts`, `app-settings.factory.ts` with `createMockAppSettings({
apiBaseUrl: 'http://localhost:5187' })`.
- HTTP: `HttpTestingController` + `http.verify()` per test.
- Stores: mock API with `useValue`; use `@ngrx/signals/testing` `patchState(unprotected(store),
…)` when needed.

Example branch coverage for a widget empty state:

```ts
it('shows empty copy when there are no headlines', async () => {
  const fixture = TestBed.createComponent(NewsList);
  fixture.componentRef.setInput('headlines', []);
  await fixture.whenStable();
  expect(fixture.nativeElement.textContent).toContain('No headlines');
});
```

## Dependencies

Latest stable packages only; commit `package-lock.json`. No prerelease packages unless the
constitution Principle XI approves them. Prefer built-in Angular/NgRx/PrimeNG over new libraries.

## Planning

- Define `TODO(DOMAINS_AND_FEATURES)` in the first feature spec: confirm domain boundaries
  (for example whether tasks and reminders share a domain).
- Every spec, plan, and task list includes a constitution compliance check.
- Record `TODO(HOSTING)` and `TODO(CI_PLATFORM)` before production release.
