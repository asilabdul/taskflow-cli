import { loadTasks, saveTasks } from './store.js';
import { shortId } from './ids.js';
import type { Task } from './types.js';

export function printHelp(): void {
  console.log('taskflow add <title>');
  console.log('taskflow list [--all]');
  console.log('taskflow done <id>');
  console.log('taskflow rm <id>');
}

export async function run(argv: string[]): Promise<number> {
  const [command, ...rest] = argv;
  if (!command || command === 'help' || command === '--help') {
    printHelp();
    return 0;
  }
  if (command === 'add') {
    const title = rest.join(' ').trim();
    if (!title) {
      console.error('title required');
      return 1;
    }
    const tasks = await loadTasks();
    const task: Task = {
      id: shortId(),
      title,
      status: 'open',
      createdAt: new Date().toISOString(),
    };
    tasks.push(task);
    await saveTasks(tasks);
    console.log(`added ${task.id}  ${task.title}`);
    return 0;
  }
  if (command === 'list') {
    const all = rest.includes('--all');
    const tasks = await loadTasks();
    const visible = all ? tasks : tasks.filter((t) => t.status === 'open');
    if (visible.length === 0) {
      console.log(all ? 'no tasks yet' : 'inbox zero');
      return 0;
    }
    for (const task of visible) {
      const mark = task.status === 'done' ? 'x' : ' ';
      console.log(`[${mark}] ${task.id}  ${task.title}`);
    }
    return 0;
  }
  if (command === 'done') {
    const id = rest[0];
    if (!id) {
      console.error('id required');
      return 1;
    }
    const tasks = await loadTasks();
    const task = tasks.find((t) => t.id === id);
    if (!task) {
      console.error(`task not found: ${id}`);
      return 1;
    }
    task.status = 'done';
    await saveTasks(tasks);
    console.log(`done ${task.id}`);
    return 0;
  }
  if (command === 'rm') {
    const id = rest[0];
    if (!id) {
      console.error('id required');
      return 1;
    }
    const tasks = await loadTasks();
    const next = tasks.filter((t) => t.id !== id);
    if (next.length === tasks.length) {
      console.error(`task not found: ${id}`);
      return 1;
    }
    await saveTasks(next);
    console.log(`removed ${id}`);
    return 0;
  }
  console.error(`unknown command: ${command}`);
  return 1;
}
