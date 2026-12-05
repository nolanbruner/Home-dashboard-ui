import { TestBed } from '@angular/core/testing';
import { createMockTasks } from '@domains/task/task.factory';
import { TaskSummary } from './task-summary';

describe('TaskSummary', () => {
  it('renders tasks', async () => {
    await TestBed.configureTestingModule({ imports: [TaskSummary] }).compileComponents();
    const fixture = TestBed.createComponent(TaskSummary);
    fixture.componentRef.setInput('tasks', createMockTasks().slice(0, 1));
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Review dashboard spec');
  });
});
