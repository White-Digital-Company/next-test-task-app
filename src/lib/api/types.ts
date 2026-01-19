export type TaskStatus = "todo" | "in_progress" | "review" | "completed";

export type Assignee = {
  id: string;
  name: string;
  avatar: string;
};

export type Task = {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;

  createdAt: string;
  updatedAt: string;
  dueDate: string;

  assignees: Assignee[];
};

export type ColumnData = {
  id: TaskStatus;
  title: string;
  tasks: Task[];
};
