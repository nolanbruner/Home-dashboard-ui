import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { Button } from 'primeng/button';
import { CalendarStore } from '@domains/calendar/calendar-store';
import { AsyncRegion } from '@shared/ui/async-region/async-region';

@Component({
  selector: 'test-calendar-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncRegion, Button, DatePipe],
  template: `
    <div class="mb-4 flex items-center justify-between">
      <h1 class="text-2xl font-bold">Calendar</h1>
      <p-button label="Refresh" (onClick)="refresh()" [loading]="store.loading()" />
    </div>
    <test-async-region
      [loading]="store.loading()"
      [error]="store.error()"
      [isEmpty]="!store.loading() && !store.error() && store.events().length === 0"
      emptyMessage="No upcoming events."
      (retry)="refresh()"
    >
      <ul class="m-0 list-none p-0">
        @for (event of store.events(); track event.id) {
          <li class="border-b border-surface-100 py-3">
            <div class="font-medium">{{ event.title }}</div>
            <div class="text-muted-color text-sm">
              {{ event.startsAt | date: 'medium' }}
              @if (event.location) {
                · {{ event.location }}
              }
            </div>
          </li>
        }
      </ul>
    </test-async-region>
  `,
})
export class CalendarPage implements OnInit {
  protected readonly store = inject(CalendarStore);

  ngOnInit(): void {
    void this.store.load();
  }

  protected refresh(): void {
    void this.store.load();
  }
}
