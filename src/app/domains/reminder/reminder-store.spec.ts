import { TestBed } from '@angular/core/testing';
import { createMockReminders } from './reminder.factory';
import { ReminderMockApi } from './reminder-mock-api';
import { ReminderStore } from './reminder-store';

describe('ReminderStore', () => {
  it('loads reminders', async () => {
    const api = { loadReminders: vi.fn().mockResolvedValue(createMockReminders()) };
    TestBed.configureTestingModule({
      providers: [ReminderStore, { provide: ReminderMockApi, useValue: api }],
    });
    const store = TestBed.inject(ReminderStore);
    await store.load();
    expect(store.reminders().length).toBe(2);
  });
});
