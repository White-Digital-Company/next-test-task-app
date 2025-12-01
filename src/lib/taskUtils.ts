import { Task, TaskStatus } from "@/types/task";

export function groupTasksByStatus(tasks: Task[]): Record<TaskStatus, Task[]> {
  return {
    "to-do": tasks.filter((t) => t.status === "to-do"),
    "in-progress": tasks.filter((t) => t.status === "in-progress"),
    review: tasks.filter((t) => t.status === "review"),
    completed: tasks.filter((t) => t.status === "completed"),
  };
}
