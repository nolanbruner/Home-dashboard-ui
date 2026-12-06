import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'test-section-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  templateUrl: './section-card.html',
  host: {
    class: 'block h-full min-w-0',
    '[class.md:col-span-2]': 'spanFull()',
  },
})
export class SectionCard {
  readonly title = input.required<string>();
  readonly viewAllLink = input<string | undefined>(undefined);
  readonly viewAllLabel = input('View all');
  /** Spans both columns on md+ home grid (symmetric top band). */
  readonly spanFull = input(false);
  /** Extra classes on the body slot (e.g. scroll regions). */
  readonly bodyClass = input('');
}