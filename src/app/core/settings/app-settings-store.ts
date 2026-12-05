import { Service, inject, signal } from '@angular/core';
import { DEFAULT_APP_SETTINGS, type AppSettings } from '@core/settings/app-settings';
import { loadAppSettingsJson } from '@core/settings/load-app-settings-json';

@Service()
export class AppSettingsStore {
  readonly #settings = signal<AppSettings>(DEFAULT_APP_SETTINGS);
  readonly #loaded = signal(false);

  readonly settings = this.#settings.asReadonly();
  readonly loaded = this.#loaded.asReadonly();

  hydrate(settings: AppSettings): void {
    this.#settings.set(settings);
    this.#loaded.set(true);
  }

  async load(): Promise<void> {
    this.hydrate(await loadAppSettingsJson());
  }
}

export function injectAppSettingsStore(): AppSettingsStore {
  return inject(AppSettingsStore);
}