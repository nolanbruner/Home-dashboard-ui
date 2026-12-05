import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { Button } from 'primeng/button';
import { WeatherStore } from '@domains/weather/weather-store';
import { AsyncRegion } from '@shared/ui/async-region/async-region';
import { formatTimestamp } from '@shared/lib/format-timestamp';

@Component({
  selector: 'test-weather-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncRegion, Button],
  template: `
    <div class="mb-4 flex items-center justify-between">
      <h1 class="text-2xl font-bold">Weather</h1>
      <p-button label="Refresh" (onClick)="refresh()" [loading]="store.loading()" />
    </div>
    @if (store.lastUpdatedAt(); as updated) {
      <p class="text-muted-color text-sm">Last updated: {{ formatTime(updated) }}</p>
    }
    <test-async-region
      [loading]="store.loading()"
      [error]="store.error()"
      [isEmpty]="!store.loading() && !store.error() && !store.snapshot()"
      emptyMessage="Weather data is not available."
      (retry)="refresh()"
    >
      @if (store.snapshot(); as snap) {
        <p class="text-xl font-semibold">
          {{ snap.temperatureF }}°F — {{ snap.summary }}
        </p>
        <p>{{ snap.locationLabel }}</p>
        @if (snap.forecastHighF && snap.forecastLowF) {
          <p class="text-sm">
            High {{ snap.forecastHighF }}°F / Low {{ snap.forecastLowF }}°F
          </p>
        }
      }
    </test-async-region>
  `,
})
export class WeatherPage implements OnInit {
  protected readonly store = inject(WeatherStore);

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
