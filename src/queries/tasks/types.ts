export interface Task {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  status: 'to-do' | 'in-progress' | 'review' | 'completed';
}
