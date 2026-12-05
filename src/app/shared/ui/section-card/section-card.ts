import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Card } from 'primeng/card';

@Component({
  selector: 'test-section-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Card, RouterLink],
  templateUrl: './section-card.html',
})
export class SectionCard {
  readonly title = input.required<string>();
  readonly viewAllLink = input<string | undefined>(undefined);
  readonly viewAllLabel = input('View all');
}
