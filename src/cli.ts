import { writeFile } from 'node:fs/promises';
import { loadTasks, saveTasks, clearDone } from './store.js';
import { shortId } from './ids.js';
import { formatTask, formatJson } from './format.js';
import { takeFlag, hasFlag } from './args.js';
import { parseDue } from './dates.js';
import { comparePriority, parsePriority } from './priority.js';
import { parseTags } from './tags.js';
import { matchesQuery } from './search.js';
import { exportJson } from './export.js';
import { importTasks } from './import.js';
import { summarize } from './stats.js';
import { requireTitle } from './validate.js';
import type { Task } from './types.js';

export function printHelp(): void {
  console.log('taskflow add <title> [--due YYYY-MM-DD] [--priority low|normal|high] [--tags a,b]');
  console.log('taskflow list [--all] [--tag name] [--json]');
  console.log('taskflow search <query>');
  console.log('taskflow done <id>');
  console.log('taskflow reopen <id>');
  console.log('taskflow edit <id> <title>');
  console.log('taskflow rm <id>');
  console.log('taskflow clear-done');
  console.log('taskflow stats');
  console.log('taskflow export [--out file.json]');
  console.log('taskflow import <file.json>');
}

async function requireTask(id: string): Promise<{ tasks: Task[]; task: Task }> {
  const tasks = await loadTasks();
  const task = tasks.find((t) => t.id === id);
  if (!task) throw new Error(`task not found: ${id}`);
  return { tasks, task };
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
      const title = requireTitle(rest.join(' '));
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
      const asJson = hasFlag(rest, '--json');
      const tag = takeFlag(rest, '--tag');
      let tasks = await loadTasks();
      if (!all) tasks = tasks.filter((t) => t.status === 'open');
      if (tag) tasks = tasks.filter((t) => t.tags?.includes(tag.toLowerCase()));
      tasks.sort((a, b) => comparePriority(a.priority, b.priority));
      if (asJson) {
        process.stdout.write(formatJson(tasks));
        return 0;
      }
      if (tasks.length === 0) {
        console.log(all ? 'no tasks yet' : 'inbox zero');
        return 0;
      }
      for (const task of tasks) console.log(formatTask(task));
      return 0;
    }
    if (command === 'search') {
      const query = rest.join(' ').trim();
      if (!query) throw new Error('query required');
      const tasks = (await loadTasks()).filter((t) => matchesQuery(t, query));
      if (tasks.length === 0) {
        console.log('no matches');
        return 0;
      }
      for (const task of tasks) console.log(formatTask(task));
      return 0;
    }
    if (command === 'done' || command === 'reopen') {
      const id = rest[0];
      if (!id) throw new Error('id required');
      const { tasks, task } = await requireTask(id);
      task.status = command === 'done' ? 'done' : 'open';
      await saveTasks(tasks);
      console.log(`${command} ${task.id}`);
      return 0;
    }
    if (command === 'edit') {
      const id = rest.shift();
      if (!id) throw new Error('id and title required');
      const title = requireTitle(rest.join(' '));
      const { tasks, task } = await requireTask(id);
      task.title = title;
      await saveTasks(tasks);
      console.log(`updated ${task.id}`);
      return 0;
    }
    if (command === 'rm') {
      const id = rest[0];
      if (!id) throw new Error('id required');
      const tasks = await loadTasks();
      const next = tasks.filter((t) => t.id !== id);
      if (next.length === tasks.length) throw new Error(`task not found: ${id}`);
      await saveTasks(next);
      console.log(`removed ${id}`);
      return 0;
    }
    if (command === 'clear-done') {
      const removed = await clearDone();
      console.log(`cleared ${removed} done tasks`);
      return 0;
    }
    if (command === 'stats') {
      const summary = summarize(await loadTasks());
      console.log(`open ${summary.open}  done ${summary.done}  overdue ${summary.overdue}`);
      return 0;
    }
    if (command === 'export') {
      const out = takeFlag(rest, '--out');
      const json = await exportJson();
      if (out) {
        await writeFile(out, json);
        console.log(`wrote ${out}`);
      } else process.stdout.write(json);
      return 0;
    }
    if (command === 'import') {
      const file = rest[0];
      if (!file) throw new Error('file required');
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
