export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'to-do' | 'in-progress' | 'review' | 'completed';
  dueDate: string;
  assignee: string;
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: string;
}
