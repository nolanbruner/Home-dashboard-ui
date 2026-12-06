import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import type { MorningBriefItem } from './morning-brief.schema';

const MAX_BRIEF_ITEMS = 10;

@Component({
  selector: 'test-morning-brief-summary',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePipe],
  template: `
    <ul class="m-0 list-none p-0">
      @for (item of displayItems(); track item.link + item.topic) {
        <li class="border-b border-surface-100 py-2 last:border-b-0">
          <p class="text-muted-color m-0 mb-1 text-xs font-medium uppercase tracking-wide">
            {{ item.topic }} · {{ item.sources.join(', ') }}
          </p>
          <p class="text-surface-900 m-0 line-clamp-2 text-sm leading-snug">{{ item.summary }}</p>
          <div class="mt-1.5 flex items-center justify-between gap-2 text-xs">
            <a
              [href]="item.link"
              target="_blank"
              rel="noopener noreferrer"
              class="text-primary font-medium no-underline hover:underline"
            >
              Read article
            </a>
            <time class="text-muted-color tabular-nums">{{
              item.publishedAt | date: 'short'
            }}</time>
          </div>
        </li>
      }
    </ul>
  `,
})
export class MorningBriefSummary {
  readonly items = input.required<MorningBriefItem[]>();

  protected readonly displayItems = computed(() => this.items().slice(0, MAX_BRIEF_ITEMS));
}