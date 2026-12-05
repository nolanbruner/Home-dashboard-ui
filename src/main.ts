import { bootstrapApplication } from '@angular/platform-browser';
import { createAppConfig } from './app/app.config';
import { App } from './app/app';
import { loadAppSettingsJson } from './app/core/settings/load-app-settings-json';

async function bootstrap(): Promise<void> {
  const settings = await loadAppSettingsJson();
  if (!settings.primeUiLicense && typeof ngDevMode !== 'undefined' && ngDevMode) {
    console.warn(
      '[PrimeUI] No primeUiLicense in appSettings.local.json — register a free Community key at https://primeui.dev/licenses/community',
    );
  }
  await bootstrapApplication(App, createAppConfig(settings));
}

bootstrap().catch((err) => console.error(err));