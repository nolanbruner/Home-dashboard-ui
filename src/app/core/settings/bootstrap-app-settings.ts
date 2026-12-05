import { InjectionToken } from '@angular/core';
import type { AppSettings } from '@core/settings/app-settings';

/** Settings loaded in `main.ts` before bootstrap (avoids duplicate fetch + supplies PrimeUI license). */
export const BOOTSTRAP_APP_SETTINGS = new InjectionToken<AppSettings>('BOOTSTRAP_APP_SETTINGS');