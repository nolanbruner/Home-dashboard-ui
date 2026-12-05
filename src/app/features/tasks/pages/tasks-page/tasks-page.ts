import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { Button } from 'primeng/button';
import { TaskStore } from '@domains/task/task-store';
import { AsyncRegion } from '@shared/ui/async-region/async-region';

@Component({
  selector: 'test-tasks-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncRegion, Button, DatePipe],
  template: `
    <div class="mb-4 flex items-center justify-between">
      <h1 class="text-2xl font-bold">Tasks</h1>
      <p-button label="Refresh" (onClick)="refresh()" [loading]="store.loading()" />
    </div>
    <p class="text-muted-color mb-4 text-sm">
      Read-only list — changes are not available in this version.
    </p>
    <test-async-region
      [loading]="store.loading()"
      [error]="store.error()"
      [isEmpty]="!store.loading() && !store.error() && store.openTasks().length === 0"
      emptyMessage="No open tasks."
      (retry)="refresh()"
    >
      <ul class="m-0 list-none p-0">
        @for (task of store.openTasks(); track task.id) {
          <li class="border-b border-surface-100 py-3">
            <span class="font-medium">{{ task.title }}</span>
            @if (task.dueDate) {
              <span class="text-muted-color ml-2 text-sm"
                >Due {{ task.dueDate | date }}</span
              >
            }
          </li>
        }
      </ul>
    </test-async-region>
  `,
})
export class TasksPage implements OnInit {
  protected readonly store = inject(TaskStore);

  ngOnInit(): void {
    void this.store.load();
  }

  protected refresh(): void {
    void this.store.load();
  }
}
