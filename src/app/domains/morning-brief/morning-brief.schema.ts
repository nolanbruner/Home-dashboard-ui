import { z } from 'zod';

/** HomeApi (.NET) emits offsets like `+00:00`, not only `Z`. */
const apiDateTimeSchema = z.iso.datetime({ offset: true });

export const morningBriefItemSchema = z.object({
  summary: z.string().max(300),
  link: z.url(),
  topic: z.string(),
  sources: z.array(z.string()),
  articleCount: z.number().int().min(1),
  publishedAt: apiDateTimeSchema,
});

export const morningBriefResponseSchema = z.object({
  generatedAt: apiDateTimeSchema,
  favoritesUsed: z.array(z.string()),
  news: z.array(morningBriefItemSchema),
  warnings: z.array(z.string()).default([]),
});

export type MorningBriefItem = z.infer<typeof morningBriefItemSchema>;
export type MorningBriefResponse = z.infer<typeof morningBriefResponseSchema>;