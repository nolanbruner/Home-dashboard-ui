import { inject } from '@angular/core';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { NEWS_LOAD_FAILED, NewsHttpApi } from './news-http-api';
import type { NewsItem } from './news.schema';

export const NewsStore = signalStore(
  { providedIn: 'root' },
  withState({
    items: [] as NewsItem[],
    loading: false,
    error: undefined as string | undefined,
  }),
  withMethods((store, api = inject(NewsHttpApi)) => ({
    async load(options?: { forceRefresh?: boolean }): Promise<void> {
      patchState(store, { loading: true, error: undefined });
      try {
        const items = await api.loadItems({
          forceRefresh: options?.forceRefresh,
        });
        patchState(store, { items, loading: false });
      } catch {
        patchState(store, { loading: false, error: NEWS_LOAD_FAILED });
      }
    },
  })),
);
