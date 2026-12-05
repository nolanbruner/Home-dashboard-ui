import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ReminderMockApi } from '@domains/reminder/reminder-mock-api';
import { createMockReminders } from '@domains/reminder/reminder.factory';
import { RemindersPage } from './reminders-page';

describe('RemindersPage', () => {
  it('loads reminders', async () => {
    await TestBed.configureTestingModule({
      imports: [RemindersPage],
      providers: [
        provideRouter([]),
        {
          provide: ReminderMockApi,
          useValue: { loadReminders: vi.fn().mockResolvedValue(createMockReminders()) },
        },
      ],
    }).compileComponents();
    const fixture = TestBed.createComponent(RemindersPage);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Take medication');
  });
});
