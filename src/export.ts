import { loadTasks } from './store.js';

export async function exportJson(): Promise<string> {
  const tasks = await loadTasks();
  return JSON.stringify(tasks, null, 2) + '\n';
}
