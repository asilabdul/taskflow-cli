import { readFile } from 'node:fs/promises';
import { loadTasks, saveTasks } from './store.js';
import { shortId } from './ids.js';
import type { Task } from './types.js';

export async function importTasks(filePath: string): Promise<number> {
  const raw = await readFile(filePath, 'utf8');
  const incoming = JSON.parse(raw) as Task[];
  if (!Array.isArray(incoming)) throw new Error('import file must be a JSON array');
  const existing = await loadTasks();
  const seen = new Set(existing.map((t) => t.id));
  let added = 0;
  for (const task of incoming) {
    if (!task.title) continue;
    if (!task.id || seen.has(task.id)) task.id = shortId();
    seen.add(task.id);
    existing.push({
      id: task.id,
      title: task.title,
      status: task.status === 'done' ? 'done' : 'open',
      createdAt: task.createdAt ?? new Date().toISOString(),
      due: task.due,
      priority: task.priority,
      tags: task.tags ?? [],
    });
    added += 1;
  }
  await saveTasks(existing);
  return added;
}
