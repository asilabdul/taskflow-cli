import chalk from 'chalk';
import type { Task } from './types.js';

export function formatTask(task: Task): string {
  const mark = task.status === 'done' ? chalk.green('x') : ' ';
  const id = chalk.dim(task.id);
  const title = task.status === 'done' ? chalk.strikethrough.gray(task.title) : task.title;
  return `[${mark}] ${id}  ${title}`;
}
