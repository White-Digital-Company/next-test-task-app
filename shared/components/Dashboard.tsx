import React from 'react';
import { cn } from '@/shared/lib/utils';
import { useQuery } from '@tanstack/react-query';
import { getTasks } from '@/lib/getTasks';
import { ITask, TaskStatus } from '@/types/task';
import { TaskColumn } from './TaskColumn';
import { DashboardSkeleton } from './DashboardSkeleton';
import { DashboardError } from '@/shared/components/DashboardError';

interface Props {
  className?: string;
}

export const Dashboard: React.FC<Props> = ({ className }) => {
  const { data, error, isLoading, isError, refetch, isFetching } = useQuery<ITask[], Error>({
    queryKey: ['tasks'],
    queryFn: getTasks,
    retry: 2,
    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 8000),
  });

  if (isLoading) return <DashboardSkeleton />;

  if (isError) {
    return (
      <DashboardError message={error?.message} onRetry={() => refetch()} isRetrying={isFetching} />
    );
  }

  const toDoTasks = data?.filter((t) => t.status === TaskStatus.ToDo) ?? [];
  const inProgressTasks = data?.filter((t) => t.status === TaskStatus.InProgress) ?? [];
  const reviewTasks = data?.filter((t) => t.status === TaskStatus.Review) ?? [];
  const completedTasks = data?.filter((t) => t.status === TaskStatus.Completed) ?? [];

  const maxLength = Math.max(
    toDoTasks.length,
    inProgressTasks.length,
    reviewTasks.length,
    completedTasks.length
  );

  return (
    <div className={cn('px-6 grid-container', className)}>
      <div className='grid grid-flow-col auto-cols-[minmax(260px,1fr)] gap-4 sm:auto-cols-auto'>
        <TaskColumn status={TaskStatus.ToDo} tasks={toDoTasks} maxLength={maxLength} />
        <TaskColumn status={TaskStatus.InProgress} tasks={inProgressTasks} maxLength={maxLength} />
        <TaskColumn status={TaskStatus.Review} tasks={reviewTasks} maxLength={maxLength} />
        <TaskColumn status={TaskStatus.Completed} tasks={completedTasks} maxLength={maxLength} />
      </div>
    </div>
  );
};
