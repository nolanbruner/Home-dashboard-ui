import { Service, inject } from '@angular/core';
import { AppSettingsStore } from '@core/settings/app-settings-store';
import { waitMockLoadDelay } from '@core/settings/mock-load-delay';
import {
  MOCK_SECTION_USER_MESSAGE,
  throwIfMockSectionFails,
} from '@core/settings/mock-section-failure';
import { createMockReminders } from './reminder.factory';
import type { Reminder } from './reminder.schema';

@Service()
export class ReminderMockApi {
  readonly #settings = inject(AppSettingsStore);

  async loadReminders(): Promise<Reminder[]> {
    await waitMockLoadDelay(this.#settings.settings().mock.loadDelayMs);
    throwIfMockSectionFails(
      'reminders',
      this.#settings.settings().mock.simulateSectionErrors,
    );
    return createMockReminders();
  }
}

export const REMINDER_LOAD_FAILED = MOCK_SECTION_USER_MESSAGE;
