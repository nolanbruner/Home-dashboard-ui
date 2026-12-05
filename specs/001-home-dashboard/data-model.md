# Data Model: Personal Home Dashboard (MVP)

**Date**: 2026-12-05  
All types are derived from Zod schemas (`z.infer`) at implementation time. IDs are stable strings
in mock data for `track` in templates.

## CalendarEvent

| Field         | Type              | Rules                                  |
| ------------- | ----------------- | -------------------------------------- |
| `id`          | string            | Non-empty, unique in mock set          |
| `title`       | string            | 1–200 chars                            |
| `startsAt`    | ISO 8601 datetime | Required                               |
| `endsAt`      | ISO 8601 datetime | Optional; if set, must be ≥ `startsAt` |
| `location`    | string            | Optional                               |
| `sourceLabel` | string            | e.g. "Personal calendar"               |

**Relationships**: None (flat list per day). Home summary: events where `startsAt` is today,
sorted ascending, take 3.

## Task

| Field      | Type                          | Rules       |
| ---------- | ----------------------------- | ----------- |
| `id`       | string                        | Unique      |
| `title`    | string                        | 1–200 chars |
| `status`   | `'open' \| 'done'`            | Required    |
| `dueDate`  | ISO date                      | Optional    |
| `priority` | `'low' \| 'medium' \| 'high'` | Optional    |

**State**: Read-only in v1 (no transitions in UI). Home summary: `status === 'open'`, sort by
due date then priority, take 5.

## Reminder

| Field       | Type                          | Rules       |
| ----------- | ----------------------------- | ----------- |
| `id`        | string                        | Unique      |
| `message`   | string                        | 1–500 chars |
| `triggerAt` | ISO 8601 datetime             | Required    |
| `status`    | `'pending' \| 'acknowledged'` | Required    |

**State**: Read-only display in v1.

## WeatherSnapshot

| Field           | Type              | Rules                            |
| --------------- | ----------------- | -------------------------------- |
| `locationLabel` | string            | e.g. city name                   |
| `summary`       | string            | Short human text                 |
| `temperatureF`  | number            | Integer plausible range −40..130 |
| `forecastHighF` | number            | Optional                         |
| `forecastLowF`  | number            | Optional                         |
| `observedAt`    | ISO 8601 datetime | Required (shown as last updated) |

## NewsItem

| Field         | Type              | Rules                            |
| ------------- | ----------------- | -------------------------------- |
| `id`          | string            | Unique                           |
| `headline`    | string            | 1–300 chars                      |
| `source`      | string            | Publisher name                   |
| `publishedAt` | ISO 8601 datetime | Required                         |
| `articleUrl`  | URL string        | External link; opened in new tab |

No full article body in v1 (no `innerHTML`).

## StockQuote

| Field           | Type              | Rules                            |
| --------------- | ----------------- | -------------------------------- |
| `symbol`        | string            | 1–10 chars, uppercase in display |
| `price`         | number            | > 0                              |
| `changePercent` | number            | Any; display with `tabular-nums` |
| `quotedAt`      | ISO 8601 datetime | Required                         |

## AutomationRun

| Field           | Type                                  | Rules                   |
| --------------- | ------------------------------------- | ----------------------- |
| `id`            | string                                | Unique                  |
| `name`          | string                                | Job or flow name        |
| `lastRunAt`     | ISO 8601 datetime                     | Required                |
| `outcome`       | `'success' \| 'failure' \| 'unknown'` | Required                |
| `detailMessage` | string                                | Optional user-safe text |

**UX rule**: `unknown` copy MUST differ from `failure` (spec edge case).

## Cross-cutting view state (per domain store)

Not persisted entities; SignalStore fields:

| Field           | Type                      | Purpose                                 |
| --------------- | ------------------------- | --------------------------------------- |
| `loading`       | boolean                   | FR-003                                  |
| `error`         | string \| undefined       | Safe user message, never raw exception  |
| `lastUpdatedAt` | ISO datetime \| undefined | FR-005 for weather, stocks, automations |

## App settings extension (runtime)

Added to `appSettingsSchema` for MVP:

| Field                        | Type          | Purpose                                    |
| ---------------------------- | ------------- | ------------------------------------------ |
| `apiBaseUrl`                 | URL           | Future backend base (no section HTTP v1)   |
| `primeUiLicense`             | string        | Optional PrimeNG 22+ PrimeUI license key   |
| `mock.loadDelayMs`           | number 0–5000 | Simulated network delay                    |
| `mock.simulateSectionErrors` | string[]      | Section keys that fail load (testing)      |
| `mock.emptyStocksWatchlist`  | boolean       | When true, stocks mock returns `[]`        |
| `featureFlags.show*`         | boolean       | Existing flags hide nav entries when false |

`primeUiLicense` is usually supplied via git-ignored `public/appSettings.local.json` in
development (see `appSettings.local.example.json`). Production builds exclude the local file
from deployed assets.
