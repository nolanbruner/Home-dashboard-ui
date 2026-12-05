import type { AppSettings } from '@core/settings/app-settings';

export interface NavItem {
  label: string;
  path: string;
  flag: keyof AppSettings['featureFlags'];
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '', flag: 'showCalendar' },
  { label: 'Calendar', path: 'calendar', flag: 'showCalendar' },
  { label: 'Tasks', path: 'tasks', flag: 'showTasks' },
  { label: 'Reminders', path: 'reminders', flag: 'showReminders' },
  { label: 'Weather', path: 'weather', flag: 'showWeather' },
  { label: 'News', path: 'news', flag: 'showNews' },
  { label: 'Stocks', path: 'stocks', flag: 'showStocks' },
  { label: 'Automations', path: 'automations', flag: 'showAutomations' },
];
