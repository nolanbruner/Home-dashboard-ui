import { computed, inject } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { CALENDAR_LOAD_FAILED, CalendarMockApi } from './calendar-mock-api';
import type { CalendarEvent } from './calendar';

interface CalendarState {
  events: CalendarEvent[];
  loading: boolean;
  error: string | undefined;
}

const initialState: CalendarState = {
  events: [],
  loading: false,
  error: undefined,
};

function isToday(iso: string): boolean {
  const d = new Date(iso);
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
}

export const CalendarStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed((store) => ({
    homeSummary: computed(() =>
      store
        .events()
        .filter((event) => isToday(event.startsAt))
        .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime())
        .slice(0, 3),
    ),
  })),
  withMethods((store, api = inject(CalendarMockApi)) => ({
    async load(): Promise<void> {
      patchState(store, { loading: true, error: undefined });
      try {
        const events = await api.loadEvents();
        patchState(store, { events, loading: false });
      } catch {
        patchState(store, { loading: false, error: CALENDAR_LOAD_FAILED });
      }
    },
  })),
);
