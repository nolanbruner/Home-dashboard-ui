# Contract: Future HTTP API (post-MVP)

**Status**: Informative only — **not implemented in v1** (FR-007).

Base URL from `appSettings.apiBaseUrl` (default `http://localhost:5187`). Responses SHOULD use
RFC 9457 Problem Details on error; client maps to safe `ApiError` per constitution.

Planned resource shapes (names provisional until backend spec exists):

| Method | Path                  | Response          |
| ------ | --------------------- | ----------------- |
| GET    | `/calendar/today`     | `CalendarEvent[]` |
| GET    | `/tasks`              | `Task[]`          |
| GET    | `/reminders`          | `Reminder[]`      |
| GET    | `/weather/current`    | `WeatherSnapshot` |
| GET    | `/news/headlines`     | `NewsItem[]`      |
| GET    | `/market/quotes`      | `StockQuote[]`    |
| GET    | `/automations/status` | `AutomationRun[]` |

Mock APIs in domains SHOULD mirror these method names (`getTodayEvents()`, etc.) so HTTP
implementations can replace mock classes without store changes.
