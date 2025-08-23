'use client'
import { StatusType, Task } from '@/shared/types/tasks'
import { DndContext } from '@dnd-kit/core'
import { Column } from './components/column'
import { useGetTasks } from './hooks/use-get-tasks'
import { useTaskDragAndDrop } from './hooks/use-task-drag-drop'

export const TaskBoard = () => {
  const { data, isLoading, isError, error } = useGetTasks()
  const { tasks, onDragEnd, sensors } = useTaskDragAndDrop(data)
  const statuses: StatusType[] = ['to-do', 'in-progress', 'review', 'completed']

  if (isLoading) {
    return <p>Loading...</p>
  }

  if (isError) {
    return <p>Error: {error.message}</p>
  }

  const maxLength = Math.max(
    ...statuses.map(s => tasks.filter((t: Task) => t.status === s).length),
  )

  return (
    <DndContext sensors={sensors} onDragEnd={onDragEnd}>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 p-3">
        {statuses.map(status => {
          const tasksInStatus = tasks.filter((t: Task) => t.status === status)
          return (
            <Column
              key={status}
              title={status}
              tasks={tasksInStatus}
              maxLength={maxLength}
            />
          )
        })}
      </div>
    </DndContext>
  )
}
