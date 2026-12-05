import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { Button } from 'primeng/button';
import { MarketStore } from '@domains/market/market-store';
import { AsyncRegion } from '@shared/ui/async-region/async-region';
import { EmptyState } from '@shared/ui/empty-state/empty-state';
import { formatTimestamp } from '@shared/lib/format-timestamp';

@Component({
  selector: 'test-stocks-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncRegion, Button, DecimalPipe, EmptyState],
  template: `
    <div class="mb-4 flex items-center justify-between">
      <h1 class="text-2xl font-bold">Stocks</h1>
      <p-button label="Refresh" (onClick)="refresh()" [loading]="store.loading()" />
    </div>
    @if (store.lastUpdatedAt(); as updated) {
      <p class="text-muted-color mb-2 text-sm tabular-nums">
        Last updated: {{ formatTime(updated) }}
      </p>
    }
    <test-async-region
      [loading]="store.loading()"
      [error]="store.error()"
      [isEmpty]="false"
      (retry)="refresh()"
    >
      @if (store.quotes().length === 0) {
        <test-empty-state
          message="Your watchlist is empty."
          hint="Add symbols when backend sync is available. Mock data shows sample quotes when the list has entries."
        />
      } @else {
        <table class="w-full border-collapse">
          <thead>
            <tr class="border-b text-left text-sm">
              <th class="py-2">Symbol</th>
              <th class="py-2">Price</th>
              <th class="py-2">Change</th>
            </tr>
          </thead>
          <tbody>
            @for (quote of store.quotes(); track quote.symbol) {
              <tr class="border-b border-surface-100">
                <td class="py-2 font-medium">{{ quote.symbol }}</td>
                <td class="tabular-nums py-2">{{ quote.price | number: '1.2-2' }}</td>
                <td class="tabular-nums py-2">
                  {{ quote.changePercent | number: '1.2-2' }}%
                </td>
              </tr>
            }
          </tbody>
        </table>
      }
    </test-async-region>
  `,
})
export class StocksPage implements OnInit {
  protected readonly store = inject(MarketStore);

  ngOnInit(): void {
    void this.store.load();
  }

  protected refresh(): void {
    void this.store.load();
  }

  protected formatTime(iso: string): string {
    return formatTimestamp(iso);
  }
}
