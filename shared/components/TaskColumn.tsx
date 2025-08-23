import React from 'react';
import { cn } from '@/shared/lib/utils';
import { ITask, TaskStatus } from '@/types/task';
import { TaskCard } from './TaskCard';

interface Props {
  status: TaskStatus;
  tasks: ITask[];
  maxLength: number;
  className?: string;
}

export const TaskColumn: React.FC<Props> = ({ status, tasks, maxLength, className }) => {
  const columnTitle = status.split('-').join(' ');

  const emptyTasksCount = maxLength - tasks.length;
  const emptyTask = new Array(emptyTasksCount).fill(0);

  return (
    <div className={cn('mt-4', className)}>
      <p className='capitalize mb-4'>
        {columnTitle} ({tasks.length})
      </p>
      <div className='flex flex-col gap-6'>
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}

        {emptyTask.map((_, index) => (
          <div
            key={index}
            className='rounded-lg w-full min-h-54 border-2 border-dashed border-secondary'
          />
        ))}
      </div>
    </div>
  );
};
