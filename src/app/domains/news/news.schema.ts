import { z } from 'zod';

export const newsItemSchema = z.object({
  id: z.string().min(1),
  headline: z.string().min(1).max(300),
  source: z.string(),
  publishedAt: z.iso.datetime(),
  articleUrl: z.url(),
});

export type NewsItem = z.infer<typeof newsItemSchema>;
