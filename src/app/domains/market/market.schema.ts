import { z } from 'zod';

export const stockQuoteSchema = z.object({
  symbol: z.string().min(1).max(10),
  price: z.number().positive(),
  changePercent: z.number(),
  quotedAt: z.iso.datetime(),
});

export type StockQuote = z.infer<typeof stockQuoteSchema>;
