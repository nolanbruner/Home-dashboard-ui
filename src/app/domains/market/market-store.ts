import { inject } from '@angular/core';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { MARKET_LOAD_FAILED, MarketMockApi } from './market-mock-api';
import type { StockQuote } from './market.schema';

export const MarketStore = signalStore(
  { providedIn: 'root' },
  withState({
    quotes: [] as StockQuote[],
    loading: false,
    error: undefined as string | undefined,
    lastUpdatedAt: undefined as string | undefined,
  }),
  withMethods((store, api = inject(MarketMockApi)) => ({
    async load(): Promise<void> {
      patchState(store, { loading: true, error: undefined });
      try {
        const quotes = await api.loadQuotes();
        const latest = quotes
          .map((q) => q.quotedAt)
          .sort()
          .at(-1);
        patchState(store, {
          quotes,
          loading: false,
          lastUpdatedAt: latest,
        });
      } catch {
        patchState(store, { loading: false, error: MARKET_LOAD_FAILED });
      }
    },
  })),
);
