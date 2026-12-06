export const MOCK_SECTION_KEYS = [
  'calendar',
  'tasks',
  'reminders',
  'weather',
  'news',
  'morningBrief',
  'stocks',
  'automations',
] as const;

export type MockSectionKey = (typeof MOCK_SECTION_KEYS)[number];
