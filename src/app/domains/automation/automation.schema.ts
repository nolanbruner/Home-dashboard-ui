import { z } from 'zod';

export const automationRunSchema = z.object({
  id: z.string().min(1),
  name: z.string(),
  lastRunAt: z.iso.datetime(),
  outcome: z.enum(['success', 'failure', 'unknown']),
  detailMessage: z.string().optional(),
});

export type AutomationRun = z.infer<typeof automationRunSchema>;
