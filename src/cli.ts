import { writeFile } from 'node:fs/promises';
import { loadTasks, saveTasks } from './store.js';
import { shortId } from './ids.js';
import { formatTask } from './format.js';
import { takeFlag, hasFlag } from './args.js';
import { parseDue } from './dates.js';
import { comparePriority, parsePriority } from './priority.js';
import { parseTags } from './tags.js';
import { matchesQuery } from './search.js';
import { exportJson } from './export.js';
import { importTasks } from './import.js';
import type { Task } from './types.js';

export function printHelp(): void {
  console.log('taskflow add <title> [--due YYYY-MM-DD] [--priority low|normal|high] [--tags a,b]');
  console.log('taskflow list [--all] [--tag name]');
  console.log('taskflow search <query>');
  console.log('taskflow done <id>');
  console.log('taskflow edit <id> <title>');
  console.log('taskflow rm <id>');
  console.log('taskflow export [--out file.json]');
  console.log('taskflow import <file.json>');
}

export async function run(argv: string[]): Promise<number> {
  const [command, ...rest] = [...argv];
  if (!command || command === 'help' || command === '--help') {
    printHelp();
    return 0;
  }
  try {
    if (command === 'add') {
      const due = parseDue(takeFlag(rest, '--due'));
      const priority = parsePriority(takeFlag(rest, '--priority'));
      const tags = parseTags(takeFlag(rest, '--tags'));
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
        due,
        priority,
        tags,
      };
      tasks.push(task);
      await saveTasks(tasks);
      console.log(`added ${task.id}  ${task.title}`);
      return 0;
    }
    if (command === 'list') {
      const all = hasFlag(rest, '--all');
      const tag = takeFlag(rest, '--tag');
      let tasks = await loadTasks();
      if (!all) tasks = tasks.filter((t) => t.status === 'open');
      if (tag) tasks = tasks.filter((t) => t.tags?.includes(tag.toLowerCase()));
      tasks.sort((a, b) => comparePriority(a.priority, b.priority));
      if (tasks.length === 0) {
        console.log(all ? 'no tasks yet' : 'inbox zero');
        return 0;
      }
      for (const task of tasks) console.log(formatTask(task));
      return 0;
    }
    if (command === 'search') {
      const query = rest.join(' ').trim();
      if (!query) {
        console.error('query required');
        return 1;
      }
      const tasks = (await loadTasks()).filter((t) => matchesQuery(t, query));
      if (tasks.length === 0) {
        console.log('no matches');
        return 0;
      }
      for (const task of tasks) console.log(formatTask(task));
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
    if (command === 'edit') {
      const id = rest.shift();
      const title = rest.join(' ').trim();
      if (!id || !title) {
        console.error('id and title required');
        return 1;
      }
      const tasks = await loadTasks();
      const task = tasks.find((t) => t.id === id);
      if (!task) {
        console.error(`task not found: ${id}`);
        return 1;
      }
      task.title = title;
      await saveTasks(tasks);
      console.log(`updated ${task.id}`);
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
    if (command === 'export') {
      const out = takeFlag(rest, '--out');
      const json = await exportJson();
      if (out) {
        await writeFile(out, json);
        console.log(`wrote ${out}`);
      } else {
        process.stdout.write(json);
      }
      return 0;
    }
    if (command === 'import') {
      const file = rest[0];
      if (!file) {
        console.error('file required');
        return 1;
      }
      const added = await importTasks(file);
      console.log(`imported ${added} tasks`);
      return 0;
    }
  } catch (err) {
    console.error(err instanceof Error ? err.message : err);
    return 1;
  }
  console.error(`unknown command: ${command}`);
  return 1;
}
