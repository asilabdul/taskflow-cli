import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import type { Task } from './types.js';

export function defaultDbPath(): string {
  if (process.env.TASKFLOW_DB) return process.env.TASKFLOW_DB;
  return path.join(os.homedir(), '.taskflow', 'tasks.json');
}

export async function loadTasks(dbPath = defaultDbPath()): Promise<Task[]> {
  try {
    const raw = await readFile(dbPath, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw new Error(`could not read task database at ${dbPath}`);
  }
}

export async function saveTasks(tasks: Task[], dbPath = defaultDbPath()): Promise<void> {
  await mkdir(path.dirname(dbPath), { recursive: true });
  try {
    await copyFile(dbPath, dbPath + '.bak');
  } catch {
    // first write has nothing to back up
  }
  await writeFile(dbPath, JSON.stringify(tasks, null, 2) + '\n');
}

export async function clearDone(dbPath = defaultDbPath()): Promise<number> {
  const tasks = await loadTasks(dbPath);
  const next = tasks.filter((t) => t.status !== 'done');
  const removed = tasks.length - next.length;
  await saveTasks(next, dbPath);
  return removed;
}
