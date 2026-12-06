import {
  ApplicationConfig,
  ErrorHandler,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import { BOOTSTRAP_APP_SETTINGS } from '@core/settings/bootstrap-app-settings';
import { AppSettingsStore } from '@core/settings/app-settings-store';
import { GlobalErrorHandler } from '@core/observability/global-error-handler';
import { appPreset } from '@core/theme/app-preset';
import type { AppSettings } from '@core/settings/app-settings';
import { routes } from './app.routes';

export function createAppConfig(settings: AppSettings): ApplicationConfig {
  const primeUiLicense = settings.primeUiLicense;

  return {
    providers: [
      provideBrowserGlobalErrorListeners(),
      provideHttpClient(),
      provideRouter(routes),
      provideAnimationsAsync(),
      providePrimeNG({
        ...(primeUiLicense ? { license: primeUiLicense } : {}),
        theme: {
          preset: appPreset,
          options: {
            darkModeSelector: false,
          },
        },
      }),
      { provide: BOOTSTRAP_APP_SETTINGS, useValue: settings },
      provideAppInitializer(() => {
        inject(AppSettingsStore).hydrate(inject(BOOTSTRAP_APP_SETTINGS));
      }),
      { provide: ErrorHandler, useClass: GlobalErrorHandler },
    ],
  };
}