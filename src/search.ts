import type { Task } from './types.js';

export function matchesQuery(task: Task, query: string): boolean {
  const q = query.toLowerCase();
  if (task.title.toLowerCase().includes(q)) return true;
  return Boolean(task.tags?.some((tag) => tag.includes(q)));
}
