import { z } from 'zod';

export const reminderSchema = z.object({
  id: z.string().min(1),
  message: z.string().min(1).max(500),
  triggerAt: z.iso.datetime(),
  status: z.enum(['pending', 'acknowledged']),
});

export type Reminder = z.infer<typeof reminderSchema>;
