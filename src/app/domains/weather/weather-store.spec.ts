import { TestBed } from '@angular/core/testing';
import { createMockWeatherSnapshot } from './weather.factory';
import { WeatherMockApi } from './weather-mock-api';
import { WeatherStore } from './weather-store';

describe('WeatherStore', () => {
  let api: { loadSnapshot: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    api = { loadSnapshot: vi.fn() };
    TestBed.configureTestingModule({
      providers: [WeatherStore, { provide: WeatherMockApi, useValue: api }],
    });
  });

  it('loads snapshot and lastUpdatedAt', async () => {
    const snap = createMockWeatherSnapshot();
    api.loadSnapshot.mockResolvedValue(snap);
    const store = TestBed.inject(WeatherStore);
    await store.load();
    expect(store.snapshot()?.temperatureF).toBe(72);
    expect(store.lastUpdatedAt()).toBe(snap.observedAt);
  });
});
