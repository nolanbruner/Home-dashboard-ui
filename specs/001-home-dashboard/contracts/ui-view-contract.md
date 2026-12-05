# Contract: Section async view (UI)

Every smart page and home summary region that loads mock data MUST implement this behavioral
contract (FR-003, FR-004, constitution Principle IX).

## States

```text
idle → loading → success | empty | error
success --refresh--> loading
error --retry--> loading
```

## Rendering

| State     | Required UI                                                                       |
| --------- | --------------------------------------------------------------------------------- |
| `loading` | Visible progress (`p-progressspinner` with `ariaLabel`) or skeleton               |
| `success` | Domain content; time-sensitive sections show `lastUpdatedAt` formatted for locale |
| `empty`   | Plain-language message; not a blank region                                        |
| `error`   | Safe message (from store); primary action **Retry** calling store `load()`        |

## Independence

Failure in one section MUST NOT prevent siblings from reaching `success` or `empty` (SC-002).

## Navigation

- Primary nav exposes: Home, Calendar, Tasks, Reminders, Weather, News, Stocks, Automations.
- Route `path` values: `''`, `calendar`, `tasks`, `reminders`, `weather`, `news`, `stocks`,
  `automations`.
- Back to home: app brand link or **Home** nav item (≤ 2 actions per SC-003).

## Read-only tasks/reminders (FR-008)

No create/edit/complete controls in templates; no `output()` events for mutation on task or
reminder rows in v1.
