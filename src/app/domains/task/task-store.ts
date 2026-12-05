import { computed, inject } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { TASK_LOAD_FAILED, TaskMockApi } from './task-mock-api';
import type { Task } from './task.schema';

const priorityOrder: Record<NonNullable<Task['priority']>, number> = {
  high: 0,
  medium: 1,
  low: 2,
};

export const TaskStore = signalStore(
  { providedIn: 'root' },
  withState({
    tasks: [] as Task[],
    loading: false,
    error: undefined as string | undefined,
  }),
  withComputed((store) => ({
    homeSummary: computed(() =>
      store
        .tasks()
        .filter((task) => task.status === 'open')
        .sort((a, b) => {
          const dueA = a.dueDate
            ? new Date(a.dueDate).getTime()
            : Number.MAX_SAFE_INTEGER;
          const dueB = b.dueDate
            ? new Date(b.dueDate).getTime()
            : Number.MAX_SAFE_INTEGER;
          if (dueA !== dueB) return dueA - dueB;
          return (
            (priorityOrder[a.priority ?? 'low'] ?? 2) -
            (priorityOrder[b.priority ?? 'low'] ?? 2)
          );
        })
        .slice(0, 5),
    ),
    openTasks: computed(() => store.tasks().filter((task) => task.status === 'open')),
  })),
  withMethods((store, api = inject(TaskMockApi)) => ({
    async load(): Promise<void> {
      patchState(store, { loading: true, error: undefined });
      try {
        const tasks = await api.loadTasks();
        patchState(store, { tasks, loading: false });
      } catch {
        patchState(store, { loading: false, error: TASK_LOAD_FAILED });
      }
    },
  })),
);
