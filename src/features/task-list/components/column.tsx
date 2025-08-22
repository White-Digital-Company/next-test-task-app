import { Task } from '@/types/tasks'
import { FC } from 'react'
import { TaskCard } from './task-card'

interface Props {
  title: string
  tasks: Task[]
}

export const Column: FC<Props> = ({ title, tasks }) => {
  return (
    <div>
      <h3 className="my-4 text-text-dark font-medium font-poppins text-base">
        {title} ({tasks.length})
      </h3>
      <div className="flex flex-col gap-3">
        {tasks.map(task => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  )
}
