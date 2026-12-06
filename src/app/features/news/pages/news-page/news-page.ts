import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { Button } from 'primeng/button';
import { NewsStore } from '@domains/news/news-store';
import { AsyncRegion } from '@shared/ui/async-region/async-region';

@Component({
  selector: 'test-news-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncRegion, Button, DatePipe],
  template: `
    <div class="mb-4 flex items-center justify-between">
      <h1 class="text-2xl font-bold">News</h1>
      <p-button label="Refresh" (onClick)="refresh()" [loading]="store.loading()" />
    </div>
    <test-async-region
      [loading]="store.loading()"
      [error]="store.error()"
      [isEmpty]="!store.loading() && !store.error() && store.items().length === 0"
      emptyMessage="No headlines available."
      (retry)="refresh()"
    >
      <ul class="m-0 list-none p-0">
        @for (item of store.items(); track item.id) {
          <li class="border-b border-surface-100 py-3">
            <a
              [href]="item.articleUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="font-medium"
            >
              {{ item.headline }}
            </a>
            <div class="text-muted-color text-sm">
              {{ item.source }} · {{ item.publishedAt | date: 'medium' }}
            </div>
          </li>
        }
      </ul>
    </test-async-region>
  `,
})
export class NewsPage implements OnInit {
  protected readonly store = inject(NewsStore);

  ngOnInit(): void {
    void this.store.load();
  }

  protected refresh(): void {
    void this.store.load({ forceRefresh: true });
  }
}
