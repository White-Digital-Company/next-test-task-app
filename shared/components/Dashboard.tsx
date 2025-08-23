import React from 'react';
import { cn } from '@/shared/lib/utils';
import { useQuery } from '@tanstack/react-query';
import { getTasks } from '@/lib/getTasks';
import { ITask, TaskStatus } from '@/types/task';
import { TaskColumn } from './TaskColumn';

interface Props {
  className?: string;
}

export const Dashboard: React.FC<Props> = ({ className }) => {
  const { data, error, isLoading } = useQuery<ITask[]>({
    queryKey: ['tasks'],
    queryFn: getTasks,
  });

  // data?.push({
  //   createdAt: '2025-05-28T19:55:05.786Z',
  //   title: 'Test Task title',
  //   description:
  //     'Create a Web design about mi nimalist food orders for our beloved clients nimalist food orders for our beloved clients nimalist food orders for our beloved clients',
  //   status: TaskStatus.ToDo,
  //   id: '11',
  // });

  const maxLength = 5;
  const toDoTasks = data?.filter((task) => task.status === TaskStatus.ToDo);
  const inProgressTasks = data?.filter((task) => task.status === TaskStatus.InProgress);
  const reviewTasks = data?.filter((task) => task.status === TaskStatus.Review);
  const completedTasks = data?.filter((task) => task.status === TaskStatus.Completed);

  return (
    <div className={cn('px-6 grid-container', className)}>
      <div className='grid grid-flow-col auto-cols-[minmax(260px,1fr)] gap-4 sm:auto-cols-auto'>
        {toDoTasks && (
          <TaskColumn status={TaskStatus.ToDo} tasks={toDoTasks} maxLength={maxLength} />
        )}
        {inProgressTasks && (
          <TaskColumn
            status={TaskStatus.InProgress}
            tasks={inProgressTasks}
            maxLength={maxLength}
          />
        )}
        {reviewTasks && (
          <TaskColumn status={TaskStatus.Review} tasks={reviewTasks} maxLength={maxLength} />
        )}
        {completedTasks && (
          <TaskColumn status={TaskStatus.Completed} tasks={completedTasks} maxLength={maxLength} />
        )}
      </div>
    </div>
  );
};
