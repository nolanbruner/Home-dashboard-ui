import { ComponentFixture, TestBed } from '@angular/core/testing';
import { createMockCalendarEvents } from '@domains/calendar/calendar.factory';
import { CalendarSummary } from './calendar-summary';

describe('CalendarSummary', () => {
  let fixture: ComponentFixture<CalendarSummary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalendarSummary],
    }).compileComponents();
    fixture = TestBed.createComponent(CalendarSummary);
  });

  it('lists event titles', () => {
    fixture.componentRef.setInput('events', createMockCalendarEvents().slice(0, 2));
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Team standup');
  });
});
