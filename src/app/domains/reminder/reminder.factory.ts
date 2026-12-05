import type { Reminder } from './reminder.schema';

export function createMockReminders(): Reminder[] {
  return [
    {
      id: 'rem-1',
      message: 'Take medication',
      triggerAt: new Date().toISOString(),
      status: 'pending',
    },
    {
      id: 'rem-2',
      message: 'Submit expense report',
      triggerAt: new Date(Date.now() + 86400000).toISOString(),
      status: 'acknowledged',
    },
  ];
}
