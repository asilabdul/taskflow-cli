#!/usr/bin/env node
import { loadTasks, saveTasks } from './store.js';
import { shortId } from './ids.js';
import type { Task } from './types.js';

async function main(): Promise<void> {
  const [command, ...rest] = process.argv.slice(2);
  if (!command || command === 'help' || command === '--help') {
    console.log('taskflow <add|list|done>');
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
  console.error(`unknown command: ${command}`);
  process.exitCode = 1;
}

main();
