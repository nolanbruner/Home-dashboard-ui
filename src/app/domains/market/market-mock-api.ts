import { Service, inject } from '@angular/core';
import { AppSettingsStore } from '@core/settings/app-settings-store';
import { waitMockLoadDelay } from '@core/settings/mock-load-delay';
import {
  MOCK_SECTION_USER_MESSAGE,
  throwIfMockSectionFails,
} from '@core/settings/mock-section-failure';
import { createEmptyWatchlist, createMockStockQuotes } from './market.factory';
import type { StockQuote } from './market.schema';

@Service()
export class MarketMockApi {
  readonly #settings = inject(AppSettingsStore);

  async loadQuotes(): Promise<StockQuote[]> {
    await waitMockLoadDelay(this.#settings.settings().mock.loadDelayMs);
    throwIfMockSectionFails(
      'stocks',
      this.#settings.settings().mock.simulateSectionErrors,
    );
    if (this.#settings.settings().mock.emptyStocksWatchlist) {
      return createEmptyWatchlist();
    }
    return createMockStockQuotes();
  }
}

export const MARKET_LOAD_FAILED = MOCK_SECTION_USER_MESSAGE;
