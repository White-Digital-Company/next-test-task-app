import { useState, useEffect } from 'react'
import {
  DragEndEvent,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { Task } from '@/shared/types/tasks'
import { useIsMobile } from '@/shared/hooks/use-mobile'

export const useTaskDragAndDrop = (data?: Task[]) => {
  const [tasks, setTasks] = useState<Task[]>([])
  const isMobile = useIsMobile()
  const touchSensor = useSensor(TouchSensor, {
    activationConstraint: { delay: 150, tolerance: 5 },
  })

  const pointerSensor = useSensor(PointerSensor, {
    activationConstraint: { distance: 5 },
  })
  const sensors = useSensors(isMobile ? touchSensor : pointerSensor)

  useEffect(() => {
    if (data) {
      setTasks(data)
    }
  }, [data])

  function onDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over) return

    const taskId = active.id as string
    const newStatus = over.id as Task['status']

    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId
          ? {
              ...task,
              status: newStatus,
            }
          : task,
      ),
    )
  }

  return { onDragEnd, sensors, tasks }
}
