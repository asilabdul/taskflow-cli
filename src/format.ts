import chalk from 'chalk';
import type { Task } from './types.js';
import { isOverdue } from './dates.js';

export function formatTask(task: Task): string {
  const mark = task.status === 'done' ? chalk.green('x') : ' ';
  const id = chalk.dim(task.id);
  let title = task.status === 'done' ? chalk.strikethrough.gray(task.title) : task.title;
  if (isOverdue(task.due, task.status)) title = chalk.red(task.title);
  const due = task.due ? chalk.cyan(` due:${task.due}`) : '';
  const pri = task.priority && task.priority !== 'normal' ? chalk.yellow(` !${task.priority}`) : '';
  const tags = task.tags?.length ? chalk.magenta(` #${task.tags.join(' #')}`) : '';
  return `[${mark}] ${id}  ${title}${pri}${due}${tags}`;
}

export function formatJson(tasks: Task[]): string {
  return JSON.stringify(tasks, null, 2) + '\n';
}
