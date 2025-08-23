import React from 'react';
import { cn } from '@/shared/lib/utils';
import { ITask, TaskStatus } from '@/types/task';
import { TaskCard } from './TaskCard';

interface Props {
  status: TaskStatus;
  tasks: ITask[];
  className?: string;
}

export const TaskColumn: React.FC<Props> = ({ status, tasks, className }) => {
  const columnTitle = status.split('-').join(' ');

  return (
    <div className={cn('mt-4', className)}>
      <p className='capitalize mb-4'>
        {columnTitle} ({tasks.length})
      </p>
      <div className='flex flex-col gap-6'>
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
};
