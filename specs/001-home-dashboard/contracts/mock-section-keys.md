# Contract: Mock section keys

Section identifiers used in `appSettings.mock.simulateSectionErrors` and store registration.

| Key           | Domain store                      | Feature route  |
| ------------- | --------------------------------- | -------------- |
| `calendar`    | `CalendarStore`                   | `/calendar`    |
| `tasks`       | `TaskStore`                       | `/tasks`       |
| `reminders`   | `ReminderStore`                   | `/reminders`   |
| `weather`     | `WeatherStore`                    | `/weather`     |
| `news`        | `NewsStore`                       | `/news`        |
| `stocks`      | `MarketStore`                     | `/stocks`      |
| `automations` | `AutomationStore`                 | `/automations` |
| `home`        | _(aggregates; not a load target)_ | `/`            |

When a key is listed in `simulateSectionErrors`, the corresponding mock API `load()` MUST reject
with a typed error mapped to a safe message in the store.
