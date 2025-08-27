'use client';

import { Task } from '@/types';
import { TaskCard } from './TaskCard';
import { TaskCardLoader } from '../ui/TaskCardLoader';

interface TaskColumnProps {
  title: string;
  tasks?: Task[];
  placeholderCount?: number;
  isLoading?: boolean;
}

export function TaskColumn({ title, tasks = [], placeholderCount = 3 }: TaskColumnProps) {
  const count = Math.max(placeholderCount - tasks.length, 0);

  return (
    <div className=" rounded-lg p-1">
      <h3 className="font-medium text-main-black mb-4">
        {title} <span>({tasks.length})</span>
      </h3>

      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}

        {Array.from({ length: count }).map((_, i) => (
          <TaskCardLoader key={`placeholder-${i}`} />
        ))}
      </div>
    </div>
  );
}
