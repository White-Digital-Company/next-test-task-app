'use client'
import { Column } from './components/column'
import { useGetTasks } from './hooks/use-get-tasks'

export const TaskList = () => {
  const { data, isLoading, isError, error } = useGetTasks()
  if (isLoading) {
    return <p>Loading...</p>
  }

  if (isError) {
    return <p>Error: {error.message}</p>
  }
  const toDo = data?.filter(task => task.status === 'to-do') || []
  const inProgress = data?.filter(task => task.status === 'in-progress') || []
  const review = data?.filter(task => task.status === 'review') || []
  const completed = data?.filter(task => task.status === 'completed') || []
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 p-3">
        <Column title={'To do'} tasks={toDo} />
        <Column title={'In progress'} tasks={inProgress} />
        <Column title={'Review'} tasks={review} />
        <Column title={'Completed'} tasks={completed} />
      </div>
    </>
  )
}
