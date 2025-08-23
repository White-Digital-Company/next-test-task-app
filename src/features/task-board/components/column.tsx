import { Task } from '@/shared/types/tasks'
import { FC } from 'react'
import { TaskCard } from './task-card'
import { useDroppable } from '@dnd-kit/core'
import { DropSlot } from './drop-slot'
import { useIsMobile } from '@/shared/hooks/use-mobile'

interface Props {
  title: string
  tasks: Task[]
  maxLength: number
}

export const Column: FC<Props> = ({ title, tasks, maxLength }) => {
  const { setNodeRef } = useDroppable({
    id: title,
  })
  const isMobile = useIsMobile()
  const dropSlotsCount = maxLength ? maxLength - tasks.length : 0
  const slotsToRender = isMobile ? 1 : Math.min(dropSlotsCount, 3)
  return (
    <div>
      <h3 className="my-4 text-text-dark font-medium font-poppins text-base first-letter:uppercase">
        {title} ({tasks.length})
      </h3>
      <div ref={setNodeRef} className="flex flex-col gap-3 min-h-30">
        {tasks.map(task => (
          <TaskCard key={task.id} task={task} />
        ))}
        {Array.from({ length: slotsToRender }).map((_, i) => (
          <DropSlot key={`slot-${title}-${i}`} />
        ))}
      </div>
    </div>
  )
}
