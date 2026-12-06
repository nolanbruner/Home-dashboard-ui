import { inject } from '@angular/core';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import {
  MORNING_BRIEF_LOAD_FAILED,
  MorningBriefHttpApi,
} from './morning-brief-http-api';
import type { MorningBriefItem } from './morning-brief.schema';

export const MorningBriefStore = signalStore(
  { providedIn: 'root' },
  withState({
    items: [] as MorningBriefItem[],
    loading: false,
    error: undefined as string | undefined,
    warnings: [] as string[],
    favoritesUsed: [] as string[],
    generatedAt: undefined as string | undefined,
  }),
  withMethods((store, api = inject(MorningBriefHttpApi)) => ({
    async load(options?: { forceRefresh?: boolean }): Promise<void> {
      patchState(store, { loading: true, error: undefined });
      try {
        const response = await api.loadMorningBrief({
          forceRefresh: options?.forceRefresh,
        });
        patchState(store, {
          items: response.news,
          warnings: response.warnings,
          favoritesUsed: response.favoritesUsed,
          generatedAt: response.generatedAt,
          loading: false,
        });
      } catch {
        patchState(store, { loading: false, error: MORNING_BRIEF_LOAD_FAILED });
      }
    },
  })),
);