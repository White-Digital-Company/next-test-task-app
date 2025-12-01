"use client"

import { useGetTasks } from "@/lib/api/use-get-tasks"
import { TaskColumn } from "@/components/task-column"
import { Skeleton } from "@/components/ui/skeleton"

export function TaskBoard() {
  const { data: tasks, isLoading } = useGetTasks()

  if (isLoading) {
    return (
      <div>
        <Skeleton className="h-10 w-64 mb-2" />
        <Skeleton className="h-5 w-48 mb-8" />
        <div className="grid grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-96" />
          ))}
        </div>
      </div>
    )
  }

  const columns = [
    { id: "todo", title: "To do", status: "to-do" },
    { id: "in_progress", title: "In progress", status: "in-progress" },
    { id: "review", title: "Review", status: "review" },
    { id: "completed", title: "Completed", status: "completed" },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">My Tasks</h1>
        <p className="text-sm text-primary">Thursday, 29 May 2025</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {columns.map((column) => {
          const columnTasks = tasks?.filter((task) => task.status === column.status) || []
          return <TaskColumn key={column.id} title={column.title} count={columnTasks.length} tasks={columnTasks} />
        })}
      </div>
    </div>
  )
}
