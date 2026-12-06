import { z } from 'zod';

const featureFlagsSchema = z.object({
  showNews: z.boolean(),
  showStocks: z.boolean(),
  showCalendar: z.boolean(),
  showTasks: z.boolean(),
  showReminders: z.boolean(),
  showWeather: z.boolean(),
  showAutomations: z.boolean(),
});

const mockSchema = z.object({
  loadDelayMs: z.number().int().min(0).max(5000).default(300),
  simulateSectionErrors: z.array(z.string()).default([]),
  emptyStocksWatchlist: z.boolean().default(false),
});

export const appSettingsSchema = z.object({
  apiBaseUrl: z.url(),
  mock: mockSchema.default({
    loadDelayMs: 300,
    simulateSectionErrors: [],
    emptyStocksWatchlist: false,
  }),
  featureFlags: featureFlagsSchema,
  /** When set and non-empty, sent as `favorites` query params on morning brief requests. */
  morningBriefFavorites: z.array(z.string()).optional(),
  /** When true in dev, merge `public/appSettings.local.json` (avoids 404 if left false). */
  loadLocalAppSettings: z.boolean().default(false),
  /** PrimeUI Community/Commercial key — PrimeNG 22+ (see primeui.dev/licenses/community). */
  primeUiLicense: z.string().min(1).optional(),
});

export type AppSettings = z.infer<typeof appSettingsSchema>;

export const DEFAULT_APP_SETTINGS: AppSettings = {
  loadLocalAppSettings: false,
  apiBaseUrl: 'http://localhost:5187',
  mock: { loadDelayMs: 300, simulateSectionErrors: [], emptyStocksWatchlist: false },
  featureFlags: {
    showNews: true,
    showStocks: true,
    showCalendar: true,
    showTasks: true,
    showReminders: true,
    showWeather: true,
    showAutomations: true,
  },
};
