import { TestBed } from '@angular/core/testing';
import { createMockAutomationRuns } from '@domains/automation/automation.factory';
import { AutomationSummary } from './automation-summary';

describe('AutomationSummary', () => {
  it('distinguishes unknown from failure copy', async () => {
    await TestBed.configureTestingModule({
      imports: [AutomationSummary],
    }).compileComponents();
    const fixture = TestBed.createComponent(AutomationSummary);
    fixture.componentRef.setInput('runs', createMockAutomationRuns());
    fixture.detectChanges();
    const text = fixture.nativeElement.textContent ?? '';
    expect(text).toContain('Status unknown');
    expect(text).toContain('Run failed');
  });
});
