export type TaskStatus = 'open' | 'done';
export type Priority = 'low' | 'normal' | 'high';

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  createdAt: string;
  due?: string;
  priority?: Priority;
  tags?: string[];
}
