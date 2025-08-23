import {
  Button,
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/shared/components/ui'
import { Task } from '@/shared/types/tasks'
import { formatDate } from '@/shared/utils/date'
import { Clock, MoreHorizontal } from 'lucide-react'
import { FC } from 'react'
import { Avatars } from './avatars'
import { useDraggable } from '@dnd-kit/core'

interface Props {
  task: Task
}

export const TaskCard: FC<Props> = ({ task }) => {
  const { title, description, createdAt, status } = task
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
  })
  const style = {
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
      : undefined,
  }
  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <Card className="h-60">
        <CardHeader>
          <CardTitle className="text-base font-poppins font-medium text-input-text text-ellipsis truncate">
            {title}
          </CardTitle>
          <CardAction>
            <MoreHorizontal className="cursor-pointer text-text-light-gray" />
          </CardAction>
        </CardHeader>
        <CardContent className="font-normal text-sm font-poppins text-card-text leading-relaxed line-clamp-3">
          {description}
        </CardContent>
        <CardFooter className="mt-auto">
          <div className="flex w-full justify-between">
            <Button disabled={status === 'completed'}>
              <Clock /> {formatDate(createdAt)}
            </Button>
            <Avatars />
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
