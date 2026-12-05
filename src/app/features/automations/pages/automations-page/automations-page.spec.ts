import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AutomationMockApi } from '@domains/automation/automation-mock-api';
import { createMockAutomationRuns } from '@domains/automation/automation.factory';
import { AutomationsPage } from './automations-page';

describe('AutomationsPage', () => {
  it('shows outcome copy', async () => {
    await TestBed.configureTestingModule({
      imports: [AutomationsPage],
      providers: [
        provideRouter([]),
        {
          provide: AutomationMockApi,
          useValue: { loadRuns: vi.fn().mockResolvedValue(createMockAutomationRuns()) },
        },
      ],
    }).compileComponents();
    const fixture = TestBed.createComponent(AutomationsPage);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Latest status is unknown');
  });
});
