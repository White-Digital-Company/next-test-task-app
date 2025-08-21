import { useDroppable } from '@dnd-kit/core'
import { ReactNode } from 'react'
import { cn } from '@/lib/utils';

export default function DroppableCell({
                                        id,
                                        children,
                                      }: { id: string; children?: ReactNode }) {
  const { setNodeRef, isOver } = useDroppable({ id })

  return (
    <div
      ref={setNodeRef}
      className={cn(
        'h-[216px] w-full rounded-[8px] border-2 border-dashed flex items-center justify-center transition-colors',
        isOver ? 'border-primary' : 'border-gray-300',
      )}
    >
      {children}
    </div>
  )
}
