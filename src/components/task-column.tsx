import { TaskCard } from "@/components/task-card"
import type { Task } from "@/lib/api/types"

interface TaskColumnProps {
  title: string
  count: number
  tasks: Task[]
}

export function TaskColumn({ title, count, tasks }: TaskColumnProps) {
  const defaultMax = Math.max(tasks.length, 3)
  const emptySlots = defaultMax - tasks.length

  return (
    <div className="flex flex-col gap-4">
      <h2 className="font-medium">
        {title} ({count})
      </h2>
      <div className="flex flex-col gap-4">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}

        {emptySlots > 0 &&
          Array.from({ length: emptySlots }).map((_, index) => (
            <div
              key={index}
              className="border-2 border-dashed rounded-xl shadow-none h-40 md:h-75 2xl:h-50 border-secondary"
            >
            </div>
          ))}
      </div>
    </div>
  )
}
