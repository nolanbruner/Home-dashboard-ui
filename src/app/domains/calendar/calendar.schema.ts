import { z } from 'zod';

export const calendarEventSchema = z
  .object({
    id: z.string().min(1),
    title: z.string().min(1).max(200),
    startsAt: z.iso.datetime(),
    endsAt: z.iso.datetime().optional(),
    location: z.string().optional(),
    sourceLabel: z.string(),
  })
  .refine(
    (event) => !event.endsAt || new Date(event.endsAt) >= new Date(event.startsAt),
    { message: 'endsAt must be >= startsAt' },
  );

export type CalendarEvent = z.infer<typeof calendarEventSchema>;
