import { Service, inject } from '@angular/core';
import { AppSettingsStore } from '@core/settings/app-settings-store';
import { waitMockLoadDelay } from '@core/settings/mock-load-delay';
import {
  MOCK_SECTION_USER_MESSAGE,
  throwIfMockSectionFails,
} from '@core/settings/mock-section-failure';
import { createMockNewsItems } from './news.factory';
import type { NewsItem } from './news.schema';

@Service()
export class NewsMockApi {
  readonly #settings = inject(AppSettingsStore);

  async loadItems(): Promise<NewsItem[]> {
    await waitMockLoadDelay(this.#settings.settings().mock.loadDelayMs);
    throwIfMockSectionFails('news', this.#settings.settings().mock.simulateSectionErrors);
    return createMockNewsItems();
  }
}

export const NEWS_LOAD_FAILED = MOCK_SECTION_USER_MESSAGE;
