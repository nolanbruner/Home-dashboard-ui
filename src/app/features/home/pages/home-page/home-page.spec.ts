import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import {
  CALENDAR_LOAD_FAILED,
  CalendarMockApi,
} from '@domains/calendar/calendar-mock-api';
import { createMockCalendarEvents } from '@domains/calendar/calendar.factory';
import { TaskMockApi } from '@domains/task/task-mock-api';
import { createMockTasks } from '@domains/task/task.factory';
import { WeatherMockApi } from '@domains/weather/weather-mock-api';
import { createMockWeatherSnapshot } from '@domains/weather/weather.factory';
import { AutomationMockApi } from '@domains/automation/automation-mock-api';
import { createMockAutomationRuns } from '@domains/automation/automation.factory';
import type { CalendarEvent } from '@domains/calendar/calendar';
import {
  MORNING_BRIEF_LOAD_FAILED,
  MorningBriefHttpApi,
} from '@domains/morning-brief/morning-brief-http-api';
import type { MorningBriefResponse } from '@domains/morning-brief/morning-brief.schema';
import { HomePage } from './home-page';

const mockMorningBrief: MorningBriefResponse = {
  generatedAt: '2026-12-05T12:00:00.000Z',
  favoritesUsed: ['AI'],
  warnings: [],
  news: [
    {
      summary: 'Clustered AI story summary.',
      link: 'https://example.com/ai',
      topic: 'AI',
      sources: ['Reuters', 'BBC'],
      articleCount: 3,
      publishedAt: '2026-12-05T11:30:00.000Z',
    },
  ],
};

describe('HomePage', () => {
  let fixture: ComponentFixture<HomePage>;
  let calendarApi: { loadEvents: ReturnType<typeof vi.fn> };
  let morningBriefApi: { loadMorningBrief: ReturnType<typeof vi.fn> };

  const defaultProviders = () => [
    provideRouter([]),
    {
      provide: CalendarMockApi,
      useFactory: () => {
        calendarApi = { loadEvents: vi.fn().mockResolvedValue(createMockCalendarEvents()) };
        return calendarApi;
      },
    },
    {
      provide: TaskMockApi,
      useValue: { loadTasks: vi.fn().mockResolvedValue(createMockTasks()) },
    },
    {
      provide: WeatherMockApi,
      useValue: {
        loadSnapshot: vi.fn().mockResolvedValue(createMockWeatherSnapshot()),
      },
    },
    {
      provide: AutomationMockApi,
      useValue: { loadRuns: vi.fn().mockResolvedValue(createMockAutomationRuns()) },
    },
    {
      provide: MorningBriefHttpApi,
      useFactory: () => {
        morningBriefApi = {
          loadMorningBrief: vi.fn().mockResolvedValue(mockMorningBrief),
        };
        return morningBriefApi;
      },
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePage],
      providers: defaultProviders(),
    }).compileComponents();
    fixture = TestBed.createComponent(HomePage);
  });

  it('renders summaries after load', async () => {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Good morning');
    expect(fixture.nativeElement.textContent).toContain('Team standup');
    expect(fixture.nativeElement.textContent).toContain('Clustered AI story summary');
  });

  it('shows loading feedback while a region is loading', async () => {
    let resolveEvents!: (events: CalendarEvent[]) => void;
    calendarApi.loadEvents.mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveEvents = resolve;
        }),
    );
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('p-progressspinner')).toBeTruthy();
    resolveEvents(createMockCalendarEvents());
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Team standup');
  });

  it('shows calendar error and retry without blanking other regions', async () => {
    calendarApi.loadEvents.mockRejectedValue(new Error('fail'));
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain(CALENDAR_LOAD_FAILED);
    expect(fixture.nativeElement.textContent).toContain('Review dashboard spec');
    const retryButtons = fixture.nativeElement.querySelectorAll('button');
    expect(retryButtons.length).toBeGreaterThan(0);
  });

  it('retries calendar load from error state', async () => {
    calendarApi.loadEvents.mockRejectedValueOnce(new Error('fail'));
    calendarApi.loadEvents.mockResolvedValueOnce(createMockCalendarEvents());
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    const retry = [...fixture.nativeElement.querySelectorAll('button')].find((btn: HTMLButtonElement) =>
      btn.textContent?.includes('Retry'),
    );
    retry?.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(calendarApi.loadEvents).toHaveBeenCalledTimes(2);
    expect(fixture.nativeElement.textContent).toContain('Team standup');
  });

  it('shows morning-brief error and retry without blanking calendar', async () => {
    morningBriefApi.loadMorningBrief.mockRejectedValue(new Error('fail'));
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain(MORNING_BRIEF_LOAD_FAILED);
    expect(fixture.nativeElement.textContent).toContain('Team standup');
  });

  it('shows explicit empty state when calendar has no events today', async () => {
    calendarApi.loadEvents.mockResolvedValue([]);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('No events scheduled for today.');
  });
});