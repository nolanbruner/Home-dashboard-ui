import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { Button } from 'primeng/button';
import { AutomationStore } from '@domains/automation/automation-store';
import { AsyncRegion } from '@shared/ui/async-region/async-region';
import { formatTimestamp } from '@shared/lib/format-timestamp';

@Component({
  selector: 'test-automations-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncRegion, Button, DatePipe],
  template: `
    <div class="mb-4 flex items-center justify-between">
      <h1 class="text-2xl font-bold">Automations</h1>
      <p-button label="Refresh" (onClick)="refresh()" [loading]="store.loading()" />
    </div>
    @if (store.lastUpdatedAt(); as updated) {
      <p class="text-muted-color mb-2 text-sm">Last updated: {{ formatTime(updated) }}</p>
    }
    <test-async-region
      [loading]="store.loading()"
      [error]="store.error()"
      [isEmpty]="!store.loading() && !store.error() && store.runs().length === 0"
      emptyMessage="No automation history."
      (retry)="refresh()"
    >
      <ul class="m-0 list-none p-0">
        @for (run of store.runs(); track run.id) {
          <li class="border-b border-surface-100 py-3">
            <div class="font-medium">{{ run.name }}</div>
            <div class="text-sm">{{ outcomeCopy(run.outcome) }}</div>
            @if (run.detailMessage) {
              <div class="text-muted-color text-sm">{{ run.detailMessage }}</div>
            }
            <div class="text-muted-color text-xs">
              {{ run.lastRunAt | date: 'medium' }}
            </div>
          </li>
        }
      </ul>
    </test-async-region>
  `,
})
export class AutomationsPage implements OnInit {
  protected readonly store = inject(AutomationStore);

  ngOnInit(): void {
    void this.store.load();
  }

  protected refresh(): void {
    void this.store.load();
  }

  protected formatTime(iso: string): string {
    return formatTimestamp(iso);
  }

  protected outcomeCopy(outcome: 'success' | 'failure' | 'unknown'): string {
    if (outcome === 'unknown') {
      return 'Latest status is unknown.';
    }
    if (outcome === 'failure') {
      return 'Latest run failed.';
    }
    return 'Latest run succeeded.';
  }
}
