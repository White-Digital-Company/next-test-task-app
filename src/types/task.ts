export interface Task {
  id: string;
  title: string;
  description?: string;
  status?: "todo" | "in-progress" | "review" | "completed" | string;
  priority?: string;
  dueDate?: string;
  createdAt: string;
  updatedAt?: string;
  category?: string;
  assignedTo?: string[];
}

export interface TasksResponse {
  tasks: Task[];
  total?: number;
}

export type TaskStatus = "todo" | "in-progress" | "review" | "completed";

