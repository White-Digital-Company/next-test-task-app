export interface ITask {
  id: string;
  createdAt: string;
  title: string;
  description: string;
  status: TaskStatus;
}

export enum TaskStatus {
  ToDo = 'to-do',
  InProgress = 'in-progress',
  Review = 'review',
  Completed = 'completed',
}