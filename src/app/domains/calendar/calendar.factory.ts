import type { CalendarEvent } from './calendar';

const today = new Date();
const todayIso = (hours: number, minutes = 0): string => {
  const d = new Date(today);
  d.setHours(hours, minutes, 0, 0);
  return d.toISOString();
};

export function createMockCalendarEvents(): CalendarEvent[] {
  return [
    {
      id: 'cal-1',
      title: 'Team standup',
      startsAt: todayIso(9, 0),
      endsAt: todayIso(9, 30),
      location: 'Video',
      sourceLabel: 'Personal calendar',
    },
    {
      id: 'cal-2',
      title: 'Lunch',
      startsAt: todayIso(12, 0),
      endsAt: todayIso(13, 0),
      sourceLabel: 'Personal calendar',
    },
    {
      id: 'cal-3',
      title: 'Project review',
      startsAt: todayIso(15, 0),
      endsAt: todayIso(16, 0),
      location: 'Office',
      sourceLabel: 'Work calendar',
    },
    {
      id: 'cal-4',
      title: 'Evening gym',
      startsAt: todayIso(18, 30),
      sourceLabel: 'Personal calendar',
    },
  ];
}
