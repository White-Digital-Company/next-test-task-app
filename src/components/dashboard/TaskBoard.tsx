'use client';

import { useTasks } from '@/hooks/useTasks';
import { TaskColumn } from './TaskColumn';

const columns = [
  { id: 'to-do', title: 'To do', status: 'to-do' as const },
  { id: 'in-progress', title: 'In progress', status: 'in-progress' as const },
  { id: 'review', title: 'Review', status: 'review' as const },
  { id: 'completed', title: 'Completed', status: 'completed' as const },
];

export function TaskBoard() {
  const { data: tasks, isLoading, error } = useTasks();

  if (error) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-red-500">Error loading tasks</p>
      </div>
    );
  }

  const tasksByStatus =
    tasks?.reduce(
      (acc, task) => {
        const status = task.status;
        if (!acc[status]) acc[status] = [];
        acc[status].push(task);
        return acc;
      },
      {} as Record<string, typeof tasks>
    ) || {};

  return (
    <div className="flex flex-wrap gap-8 justify-start">
      {columns.map((column) => (
        <TaskColumn
          key={column.id}
          title={column.title}
          tasks={tasksByStatus[column.status] || []}
          isLoading={isLoading}
        />
      ))}
    </div>
  );
}
