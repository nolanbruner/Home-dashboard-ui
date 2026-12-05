import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { Task } from '@domains/task/task.schema';

@Component({
  selector: 'test-task-summary',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul class="m-0 list-none p-0">
      @for (task of tasks(); track task.id) {
        <li class="border-b border-surface-100 py-2 last:border-b-0">{{ task.title }}</li>
      }
    </ul>
  `,
})
export class TaskSummary {
  readonly tasks = input.required<Task[]>();
}
