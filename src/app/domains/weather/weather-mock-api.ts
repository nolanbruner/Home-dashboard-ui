import { Service, inject } from '@angular/core';
import { AppSettingsStore } from '@core/settings/app-settings-store';
import { waitMockLoadDelay } from '@core/settings/mock-load-delay';
import {
  MOCK_SECTION_USER_MESSAGE,
  throwIfMockSectionFails,
} from '@core/settings/mock-section-failure';
import { createMockWeatherSnapshot } from './weather.factory';
import type { WeatherSnapshot } from './weather.schema';

@Service()
export class WeatherMockApi {
  readonly #settings = inject(AppSettingsStore);

  async loadSnapshot(): Promise<WeatherSnapshot> {
    await waitMockLoadDelay(this.#settings.settings().mock.loadDelayMs);
    throwIfMockSectionFails(
      'weather',
      this.#settings.settings().mock.simulateSectionErrors,
    );
    return createMockWeatherSnapshot();
  }
}

export const WEATHER_LOAD_FAILED = MOCK_SECTION_USER_MESSAGE;
