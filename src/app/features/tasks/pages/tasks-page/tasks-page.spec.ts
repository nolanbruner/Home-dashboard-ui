import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TaskMockApi } from '@domains/task/task-mock-api';
import { createMockTasks } from '@domains/task/task.factory';
import { TasksPage } from './tasks-page';

describe('TasksPage', () => {
  it('lists open tasks read-only', async () => {
    await TestBed.configureTestingModule({
      imports: [TasksPage],
      providers: [
        provideRouter([]),
        {
          provide: TaskMockApi,
          useValue: { loadTasks: vi.fn().mockResolvedValue(createMockTasks()) },
        },
      ],
    }).compileComponents();
    const fixture = TestBed.createComponent(TasksPage);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Read-only');
  });
});
