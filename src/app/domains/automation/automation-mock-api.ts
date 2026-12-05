import { Service, inject } from '@angular/core';
import { AppSettingsStore } from '@core/settings/app-settings-store';
import { waitMockLoadDelay } from '@core/settings/mock-load-delay';
import {
  MOCK_SECTION_USER_MESSAGE,
  throwIfMockSectionFails,
} from '@core/settings/mock-section-failure';
import { createMockAutomationRuns } from './automation.factory';
import type { AutomationRun } from './automation.schema';

@Service()
export class AutomationMockApi {
  readonly #settings = inject(AppSettingsStore);

  async loadRuns(): Promise<AutomationRun[]> {
    await waitMockLoadDelay(this.#settings.settings().mock.loadDelayMs);
    throwIfMockSectionFails(
      'automations',
      this.#settings.settings().mock.simulateSectionErrors,
    );
    return createMockAutomationRuns();
  }
}

export const AUTOMATION_LOAD_FAILED = MOCK_SECTION_USER_MESSAGE;
