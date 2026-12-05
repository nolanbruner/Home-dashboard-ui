import type { AutomationRun } from './automation.schema';

export function createMockAutomationRuns(): AutomationRun[] {
  const now = new Date().toISOString();
  return [
    {
      id: 'auto-1',
      name: 'Nightly backup',
      lastRunAt: now,
      outcome: 'success',
      detailMessage: 'Completed in 42s',
    },
    {
      id: 'auto-2',
      name: 'Garden sensors',
      lastRunAt: now,
      outcome: 'unknown',
      detailMessage: 'Waiting for device response',
    },
    {
      id: 'auto-3',
      name: 'Media sync',
      lastRunAt: now,
      outcome: 'failure',
      detailMessage: 'Destination unreachable',
    },
  ];
}
