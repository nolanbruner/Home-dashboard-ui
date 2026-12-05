import { Service, inject } from '@angular/core';
import { AppSettingsStore } from '@core/settings/app-settings-store';
import { waitMockLoadDelay } from '@core/settings/mock-load-delay';
import {
  MOCK_SECTION_USER_MESSAGE,
  throwIfMockSectionFails,
} from '@core/settings/mock-section-failure';
import type { CalendarEvent } from './calendar';
import { createMockCalendarEvents } from './calendar.factory';

@Service()
export class CalendarMockApi {
  readonly #settings = inject(AppSettingsStore);

  async loadEvents(): Promise<CalendarEvent[]> {
    const { loadDelayMs, simulateSectionErrors } = this.#settings.settings().mock;
    await waitMockLoadDelay(loadDelayMs);
    throwIfMockSectionFails('calendar', simulateSectionErrors);
    return createMockCalendarEvents();
  }
}

export const CALENDAR_LOAD_FAILED = MOCK_SECTION_USER_MESSAGE;
