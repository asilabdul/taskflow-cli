import chalk from 'chalk';
import type { Task } from './types.js';
import { isOverdue } from './dates.js';

export function formatTask(task: Task): string {
  const mark = task.status === 'done' ? chalk.green('x') : ' ';
  const id = chalk.dim(task.id);
  let title = task.status === 'done' ? chalk.strikethrough.gray(task.title) : task.title;
  if (isOverdue(task.due, task.status)) {
    title = chalk.red(task.title);
  }
  const due = task.due ? chalk.cyan(`  due ${task.due}`) : '';
  return `[${mark}] ${id}  ${title}${due}`;
}
