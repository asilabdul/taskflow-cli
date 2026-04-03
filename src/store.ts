import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import type { Task } from './types.js';

export function defaultDbPath(): string {
  return path.join(os.homedir(), '.taskflow', 'tasks.json');
}

export async function loadTasks(dbPath = defaultDbPath()): Promise<Task[]> {
  try {
    const raw = await readFile(dbPath, 'utf8');
    return JSON.parse(raw) as Task[];
  } catch {
    return [];
  }
}

export async function saveTasks(tasks: Task[], dbPath = defaultDbPath()): Promise<void> {
  await mkdir(path.dirname(dbPath), { recursive: true });
  await writeFile(dbPath, JSON.stringify(tasks, null, 2) + '\n');
}
