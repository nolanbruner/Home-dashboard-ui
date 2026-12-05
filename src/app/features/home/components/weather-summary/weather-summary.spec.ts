import { TestBed } from '@angular/core/testing';
import { createMockWeatherSnapshot } from '@domains/weather/weather.factory';
import { WeatherSummary } from './weather-summary';

describe('WeatherSummary', () => {
  it('shows temperature', async () => {
    await TestBed.configureTestingModule({
      imports: [WeatherSummary],
    }).compileComponents();
    const fixture = TestBed.createComponent(WeatherSummary);
    fixture.componentRef.setInput('snapshot', createMockWeatherSnapshot());
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('72°F');
  });
});
