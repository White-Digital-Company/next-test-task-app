'use client';
import { getTasks } from '@/lib/getTasks';
import { PageHeader } from '@/shared/components/PageHeader';
import { TaskCard } from '@/shared/components/TaskCard';
import { TaskColumn } from '@/shared/components/TaskColumn';
import { ITask, TaskStatus } from '@/types/task';
import { useQuery } from '@tanstack/react-query';

export default function Dashboard() {
  const { data, error, isLoading } = useQuery<ITask[]>({
    queryKey: ['tasks'],
    queryFn: getTasks,
  });

  // data?.push({
  //   createdAt: '2025-05-28T19:55:05.786Z',
  //   title: 'Test Task title',
  //   description: 'Create a Web design about mi nimalist food orders for our beloved clients nimalist food orders for our beloved clients nimalist food orders for our beloved clients',
  //   status: TaskStatus.Completed,
  //   id: '11',
  // });

  const toDoTasks = data?.filter((task) => task.status === TaskStatus.ToDo);
  const inProgressTasks = data?.filter((task) => task.status === TaskStatus.InProgress);
  const reviewTasks = data?.filter((task) => task.status === TaskStatus.Review);
  const completedTasks = data?.filter((task) => task.status === TaskStatus.Completed);

  return (
    <main className='min-h-[100vh] bg-[#F7F9FD] w-full py-10 px-8'>
      <PageHeader title='My tasks' />
      <div className='mt-6 flex gap-8'>
        {toDoTasks && <TaskColumn status={TaskStatus.ToDo} tasks={toDoTasks} />}
        {inProgressTasks && <TaskColumn status={TaskStatus.InProgress} tasks={inProgressTasks} />}
        {reviewTasks && <TaskColumn status={TaskStatus.Review} tasks={reviewTasks} />}
        {completedTasks && <TaskColumn status={TaskStatus.Completed} tasks={completedTasks} />}
      </div>
    </main>
  );
}
