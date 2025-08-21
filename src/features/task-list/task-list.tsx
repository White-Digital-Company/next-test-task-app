'use client'

import { useGetTasks } from '@/hooks/use-get-tasks'

export const TaskList = () => {
  const { data, isLoading, isError, error } = useGetTasks()
  if (isLoading) {
    return <p>Завантаження завдань...</p>
  }

  if (isError) {
    return <p>Помилка: {error.message}</p>
  }

  return (
    <>
      <div className="">
        {data?.map(task => (
          <li key={task.id}>{task.title}</li>
        ))}
      </div>
    </>
  )
}
