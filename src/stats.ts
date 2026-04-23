import type { Task } from './types.js';

export function summarize(tasks: Task[]): { open: number; done: number; overdue: number } {
  const today = new Date().toISOString().slice(0, 10);
  return {
    open: tasks.filter((t) => t.status === 'open').length,
    done: tasks.filter((t) => t.status === 'done').length,
    overdue: tasks.filter((t) => t.status === 'open' && t.due && t.due < today).length,
  };
}
