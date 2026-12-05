import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { WeatherSnapshot } from '@domains/weather/weather.schema';

@Component({
  selector: 'test-weather-summary',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (snapshot(); as snap) {
      <p class="m-0 text-lg font-semibold">
        {{ snap.temperatureF }}°F — {{ snap.summary }}
      </p>
      <p class="text-muted-color m-0 text-sm">{{ snap.locationLabel }}</p>
    }
  `,
})
export class WeatherSummary {
  readonly snapshot = input.required<WeatherSnapshot | undefined>();
}
