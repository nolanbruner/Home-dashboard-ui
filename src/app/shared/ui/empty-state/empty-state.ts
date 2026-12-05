import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'test-empty-state',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="flex flex-col items-center gap-2 py-6 text-center text-muted-color"
      role="status"
    >
      <i class="pi pi-inbox text-3xl" aria-hidden="true"></i>
      <p>{{ message() }}</p>
      @if (hint()) {
        <p class="text-sm">{{ hint() }}</p>
      }
    </div>
  `,
})
export class EmptyState {
  readonly message = input('No items yet.');
  readonly hint = input<string | undefined>(undefined);
}
