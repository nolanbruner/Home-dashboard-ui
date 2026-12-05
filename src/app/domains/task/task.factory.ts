import type { Task } from './task.schema';

export function createMockTasks(): Task[] {
  const today = new Date().toISOString().slice(0, 10);
  return [
    {
      id: 'task-1',
      title: 'Review dashboard spec',
      status: 'open',
      dueDate: today,
      priority: 'high',
    },
    { id: 'task-2', title: 'Buy groceries', status: 'open', priority: 'medium' },
    {
      id: 'task-3',
      title: 'Call dentist',
      status: 'open',
      dueDate: today,
      priority: 'low',
    },
    { id: 'task-4', title: 'Archive old files', status: 'done' },
    { id: 'task-5', title: 'Plan weekend', status: 'open', priority: 'low' },
    { id: 'task-6', title: 'Water plants', status: 'open', priority: 'medium' },
  ];
}
