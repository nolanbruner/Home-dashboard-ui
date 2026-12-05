import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CalendarMockApi } from '@domains/calendar/calendar-mock-api';
import { createMockCalendarEvents } from '@domains/calendar/calendar.factory';
import { CalendarPage } from './calendar-page';

describe('CalendarPage', () => {
  it('shows events', async () => {
    await TestBed.configureTestingModule({
      imports: [CalendarPage],
      providers: [
        provideRouter([]),
        {
          provide: CalendarMockApi,
          useValue: { loadEvents: vi.fn().mockResolvedValue(createMockCalendarEvents()) },
        },
      ],
    }).compileComponents();
    const fixture = TestBed.createComponent(CalendarPage);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Calendar');
    expect(fixture.nativeElement.textContent).toContain('Team standup');
  });
});
