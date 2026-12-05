import { TestBed } from '@angular/core/testing';
import { CALENDAR_LOAD_FAILED, CalendarMockApi } from './calendar-mock-api';
import { createMockCalendarEvents } from './calendar.factory';
import { CalendarStore } from './calendar-store';

describe('CalendarStore', () => {
  let api: { loadEvents: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    api = { loadEvents: vi.fn() };
    TestBed.configureTestingModule({
      providers: [CalendarStore, { provide: CalendarMockApi, useValue: api }],
    });
  });

  it('loads events successfully', async () => {
    api.loadEvents.mockResolvedValue(createMockCalendarEvents());
    const store = TestBed.inject(CalendarStore);
    await store.load();
    expect(store.events().length).toBeGreaterThan(0);
    expect(store.loading()).toBe(false);
    expect(store.error()).toBeUndefined();
  });

  it('sets error on failure', async () => {
    api.loadEvents.mockRejectedValue(new Error('fail'));
    const store = TestBed.inject(CalendarStore);
    await store.load();
    expect(store.error()).toBe(CALENDAR_LOAD_FAILED);
    expect(store.loading()).toBe(false);
  });

  it('refresh reloads data', async () => {
    api.loadEvents.mockResolvedValue(createMockCalendarEvents());
    const store = TestBed.inject(CalendarStore);
    await store.load();
    await store.load();
    expect(api.loadEvents).toHaveBeenCalledTimes(2);
  });
});
