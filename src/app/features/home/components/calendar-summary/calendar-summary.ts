import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { CalendarEvent } from '@domains/calendar/calendar';

@Component({
  selector: 'test-calendar-summary',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul class="m-0 list-none p-0">
      @for (event of events(); track event.id) {
        <li class="border-b border-surface-100 py-2 last:border-b-0">
          <span class="font-medium">{{ event.title }}</span>
          <span class="text-muted-color ml-2 text-sm">{{
            event.startsAt | date: 'shortTime'
          }}</span>
        </li>
      }
    </ul>
  `,
  imports: [DatePipe],
})
export class CalendarSummary {
  readonly events = input.required<CalendarEvent[]>();
}
