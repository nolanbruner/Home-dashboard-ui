import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { AutomationRun } from '@domains/automation/automation.schema';

function outcomeLabel(outcome: AutomationRun['outcome']): string {
  if (outcome === 'unknown') {
    return 'Status unknown';
  }
  if (outcome === 'failure') {
    return 'Run failed';
  }
  return 'Run succeeded';
}

@Component({
  selector: 'test-automation-summary',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul class="m-0 list-none p-0">
      @for (run of runs(); track run.id) {
        <li class="border-b border-surface-100 py-2 last:border-b-0">
          <span class="font-medium">{{ run.name }}</span>
          <span class="text-muted-color ml-2 text-sm">{{ outcomeText(run) }}</span>
        </li>
      }
    </ul>
  `,
})
export class AutomationSummary {
  readonly runs = input.required<AutomationRun[]>();

  protected outcomeText(run: AutomationRun): string {
    return outcomeLabel(run.outcome);
  }
}
