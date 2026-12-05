import { TestBed } from '@angular/core/testing';
import { TASK_LOAD_FAILED, TaskMockApi } from './task-mock-api';
import { createMockTasks } from './task.factory';
import { TaskStore } from './task-store';

describe('TaskStore', () => {
  let api: { loadTasks: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    api = { loadTasks: vi.fn() };
    TestBed.configureTestingModule({
      providers: [TaskStore, { provide: TaskMockApi, useValue: api }],
    });
  });

  it('loads tasks', async () => {
    api.loadTasks.mockResolvedValue(createMockTasks());
    const store = TestBed.inject(TaskStore);
    await store.load();
    expect(store.tasks().length).toBeGreaterThan(0);
  });

  it('handles failure', async () => {
    api.loadTasks.mockRejectedValue(new Error());
    const store = TestBed.inject(TaskStore);
    await store.load();
    expect(store.error()).toBe(TASK_LOAD_FAILED);
  });
});
