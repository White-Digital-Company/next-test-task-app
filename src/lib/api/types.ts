export interface Task {
  id: string;
  title: string;
  description: string;
  status: "to-do" | "in-progress" | "review" | "completed";
  dueDate: string;
  assignees: Array<{
    id: string;
    name: string;
    avatar: string;
  }>;
}
