import { inject } from '@angular/core';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { WEATHER_LOAD_FAILED, WeatherMockApi } from './weather-mock-api';
import type { WeatherSnapshot } from './weather.schema';

export const WeatherStore = signalStore(
  { providedIn: 'root' },
  withState({
    snapshot: undefined as WeatherSnapshot | undefined,
    loading: false,
    error: undefined as string | undefined,
    lastUpdatedAt: undefined as string | undefined,
  }),
  withMethods((store, api = inject(WeatherMockApi)) => ({
    async load(): Promise<void> {
      patchState(store, { loading: true, error: undefined });
      try {
        const snapshot = await api.loadSnapshot();
        patchState(store, {
          snapshot,
          loading: false,
          lastUpdatedAt: snapshot.observedAt,
        });
      } catch {
        patchState(store, { loading: false, error: WEATHER_LOAD_FAILED });
      }
    },
  })),
);
