import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { WeatherMockApi } from '@domains/weather/weather-mock-api';
import { createMockWeatherSnapshot } from '@domains/weather/weather.factory';
import { WeatherPage } from './weather-page';

describe('WeatherPage', () => {
  it('shows last updated after refresh', async () => {
    const snap = createMockWeatherSnapshot();
    await TestBed.configureTestingModule({
      imports: [WeatherPage],
      providers: [
        provideRouter([]),
        {
          provide: WeatherMockApi,
          useValue: { loadSnapshot: vi.fn().mockResolvedValue(snap) },
        },
      ],
    }).compileComponents();
    const fixture = TestBed.createComponent(WeatherPage);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Last updated');
    expect(fixture.nativeElement.textContent).toContain('72°F');
  });
});
