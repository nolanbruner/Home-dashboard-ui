import { inject } from '@angular/core';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { REMINDER_LOAD_FAILED, ReminderMockApi } from './reminder-mock-api';
import type { Reminder } from './reminder.schema';

export const ReminderStore = signalStore(
  { providedIn: 'root' },
  withState({
    reminders: [] as Reminder[],
    loading: false,
    error: undefined as string | undefined,
  }),
  withMethods((store, api = inject(ReminderMockApi)) => ({
    async load(): Promise<void> {
      patchState(store, { loading: true, error: undefined });
      try {
        const reminders = await api.loadReminders();
        patchState(store, { reminders, loading: false });
      } catch {
        patchState(store, { loading: false, error: REMINDER_LOAD_FAILED });
      }
    },
  })),
);
