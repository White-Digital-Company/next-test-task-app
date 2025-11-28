export type TaskStatus = "to-do" | "in-progress" | "review" | "completed";

export interface Task {
  id: string;
  createdAt: string;
  title: string;
  description: string;
  status: TaskStatus;
}

export interface TasksByStatus {
  "to-do": Task[];
  "in-progress": Task[];
  "review": Task[];
  "completed": Task[];
}
