export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  status: "todo" | "inProgress" | "review" | "completed";
  assignees?: string[];
}

