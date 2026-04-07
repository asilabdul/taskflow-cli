#!/usr/bin/env node
import { loadTasks, saveTasks } from './store.js';
import { shortId } from './ids.js';
import type { Task } from './types.js';

function printHelp(): void {
  console.log('taskflow add <title>');
  console.log('taskflow list [--all]');
  console.log('taskflow done <id>');
}

async function main(): Promise<void> {
  const [command, ...rest] = process.argv.slice(2);
  if (!command || command === 'help' || command === '--help') {
    printHelp();
    return;
  }
  if (command === 'add') {
    const title = rest.join(' ').trim();
    if (!title) {
      console.error('title required');
      process.exitCode = 1;
      return;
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
    return;
  }
  if (command === 'list') {
    const all = rest.includes('--all');
    const tasks = await loadTasks();
    const visible = all ? tasks : tasks.filter((t) => t.status === 'open');
    if (visible.length === 0) {
      console.log(all ? 'no tasks yet' : 'inbox zero');
      return;
    }
    for (const task of visible) {
      const mark = task.status === 'done' ? 'x' : ' ';
      console.log(`[${mark}] ${task.id}  ${task.title}`);
    }
    return;
  }
  console.error(`unknown command: ${command}`);
  process.exitCode = 1;
}

main();
