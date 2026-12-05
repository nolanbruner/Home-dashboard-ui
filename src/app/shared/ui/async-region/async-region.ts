import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Button } from 'primeng/button';
import { ProgressSpinner } from 'primeng/progressspinner';

@Component({
  selector: 'test-async-region',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Button, ProgressSpinner],
  templateUrl: './async-region.html',
})
export class AsyncRegion {
  readonly loading = input(false);
  readonly error = input<string | undefined>(undefined);
  readonly isEmpty = input(false);
  readonly emptyMessage = input('Nothing to show right now.');
  readonly retry = output<void>();

  protected readonly retryClicked = (): void => {
    this.retry.emit();
  };
}
