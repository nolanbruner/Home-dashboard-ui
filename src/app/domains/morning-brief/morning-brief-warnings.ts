import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'test-morning-brief-warnings',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (warnings().length > 0) {
      <p
        class="text-muted-color border-surface-200 bg-surface-50 mb-3 rounded-lg border px-3 py-2 text-xs"
        role="status"
      >
        Some sources were unavailable; coverage may be incomplete.
        @if (warnings().length === 1) {
          <span class="mt-1 block">{{ warnings()[0] }}</span>
        }
      </p>
    }
  `,
})
export class MorningBriefWarnings {
  readonly warnings = input.required<string[]>();
}