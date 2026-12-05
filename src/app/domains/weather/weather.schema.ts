import { z } from 'zod';

export const weatherSnapshotSchema = z.object({
  locationLabel: z.string(),
  summary: z.string(),
  temperatureF: z.number().int().min(-40).max(130),
  forecastHighF: z.number().optional(),
  forecastLowF: z.number().optional(),
  observedAt: z.iso.datetime(),
});

export type WeatherSnapshot = z.infer<typeof weatherSnapshotSchema>;
