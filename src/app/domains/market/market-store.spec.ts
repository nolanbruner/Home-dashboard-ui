import { TestBed } from '@angular/core/testing';
import { AppSettingsStore } from '@core/settings/app-settings-store';
import { DEFAULT_APP_SETTINGS } from '@core/settings/app-settings';
import { createMockStockQuotes } from './market.factory';
import { MarketMockApi } from './market-mock-api';
import { MarketStore } from './market-store';

describe('MarketStore', () => {
  it('loads quotes', async () => {
    const api = { loadQuotes: vi.fn().mockResolvedValue(createMockStockQuotes()) };
    TestBed.configureTestingModule({
      providers: [MarketStore, { provide: MarketMockApi, useValue: api }],
    });
    const store = TestBed.inject(MarketStore);
    await store.load();
    expect(store.quotes().length).toBe(2);
    expect(store.lastUpdatedAt()).toBeTruthy();
  });

  it('returns empty quotes when mock.emptyStocksWatchlist is enabled', async () => {
    const settings = {
      ...DEFAULT_APP_SETTINGS,
      mock: { ...DEFAULT_APP_SETTINGS.mock, emptyStocksWatchlist: true },
    };
    TestBed.configureTestingModule({
      providers: [
        MarketStore,
        MarketMockApi,
        {
          provide: AppSettingsStore,
          useValue: { settings: () => settings },
        },
      ],
    });
    const store = TestBed.inject(MarketStore);
    await store.load();
    expect(store.quotes()).toEqual([]);
  });
});
