import { z } from 'zod';

export const taskSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1).max(200),
  status: z.enum(['open', 'done']),
  dueDate: z.iso.date().optional(),
  priority: z.enum(['low', 'medium', 'high']).optional(),
});

export type Task = z.infer<typeof taskSchema>;
