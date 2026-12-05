import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { Button } from 'primeng/button';
import { ReminderStore } from '@domains/reminder/reminder-store';
import { AsyncRegion } from '@shared/ui/async-region/async-region';

@Component({
  selector: 'test-reminders-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncRegion, Button, DatePipe],
  template: `
    <div class="mb-4 flex items-center justify-between">
      <h1 class="text-2xl font-bold">Reminders</h1>
      <p-button label="Refresh" (onClick)="refresh()" [loading]="store.loading()" />
    </div>
    <test-async-region
      [loading]="store.loading()"
      [error]="store.error()"
      [isEmpty]="!store.loading() && !store.error() && store.reminders().length === 0"
      emptyMessage="No reminders."
      (retry)="refresh()"
    >
      <ul class="m-0 list-none p-0">
        @for (reminder of store.reminders(); track reminder.id) {
          <li class="border-b border-surface-100 py-3">
            <div>{{ reminder.message }}</div>
            <div class="text-muted-color text-sm">
              {{ reminder.triggerAt | date: 'medium' }}
            </div>
          </li>
        }
      </ul>
    </test-async-region>
  `,
})
export class RemindersPage implements OnInit {
  protected readonly store = inject(ReminderStore);

  ngOnInit(): void {
    void this.store.load();
  }

  protected refresh(): void {
    void this.store.load();
  }
}
