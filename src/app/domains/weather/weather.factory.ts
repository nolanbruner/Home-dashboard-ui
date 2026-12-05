import type { WeatherSnapshot } from './weather.schema';

export function createMockWeatherSnapshot(): WeatherSnapshot {
  return {
    locationLabel: 'Austin, TX',
    summary: 'Partly cloudy',
    temperatureF: 72,
    forecastHighF: 78,
    forecastLowF: 58,
    observedAt: new Date().toISOString(),
  };
}
