import { Service, inject } from '@angular/core';
import { AppSettingsStore } from '@core/settings/app-settings-store';
import { waitMockLoadDelay } from '@core/settings/mock-load-delay';
import {
  MOCK_SECTION_USER_MESSAGE,
  throwIfMockSectionFails,
} from '@core/settings/mock-section-failure';
import { createMockTasks } from './task.factory';
import type { Task } from './task.schema';

@Service()
export class TaskMockApi {
  readonly #settings = inject(AppSettingsStore);

  async loadTasks(): Promise<Task[]> {
    await waitMockLoadDelay(this.#settings.settings().mock.loadDelayMs);
    throwIfMockSectionFails(
      'tasks',
      this.#settings.settings().mock.simulateSectionErrors,
    );
    return createMockTasks();
  }
}

export const TASK_LOAD_FAILED = MOCK_SECTION_USER_MESSAGE;
