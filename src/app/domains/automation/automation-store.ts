import { inject } from '@angular/core';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { AUTOMATION_LOAD_FAILED, AutomationMockApi } from './automation-mock-api';
import type { AutomationRun } from './automation.schema';

export const AutomationStore = signalStore(
  { providedIn: 'root' },
  withState({
    runs: [] as AutomationRun[],
    loading: false,
    error: undefined as string | undefined,
    lastUpdatedAt: undefined as string | undefined,
  }),
  withMethods((store, api = inject(AutomationMockApi)) => ({
    async load(): Promise<void> {
      patchState(store, { loading: true, error: undefined });
      try {
        const runs = await api.loadRuns();
        const latest = runs
          .map((r) => r.lastRunAt)
          .sort()
          .at(-1);
        patchState(store, {
          runs,
          loading: false,
          lastUpdatedAt: latest,
        });
      } catch {
        patchState(store, { loading: false, error: AUTOMATION_LOAD_FAILED });
      }
    },
  })),
);
