import { useDraggable } from '@dnd-kit/core';
import { Clock, EllipsisIcon } from 'lucide-react';
import { Task } from '@/queries/tasks/types';

export default function DraggableCard({ id, title, description, createdAt }: Task) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  const formattedDate = new Date(createdAt).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
  });

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="bg-white p-4 h-[216px] w-full rounded-[8px] ring-2 ring-white cursor-grab flex flex-col justify-between"
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-lg mb-1">{title}</h3>
          <p className="text-sm text-gray-500 leading-snug line-clamp-3">{description}</p>
        </div>
        <EllipsisIcon className="text-muted-foreground min-w-[24px]" size={24} />
      </div>

      <div className="flex items-center justify-between mt-4">
        <span className="inline-flex items-center gap-1 bg-primary h-[28px] text-white text-xs px-2 py-1 rounded">
          <Clock className="w-4 h-4" /> {formattedDate}
        </span>
        <div className="flex -space-x-2">
          <div className="w-8 h-8 rounded-full bg-gray-300" />
          <div className="w-8 h-8 rounded-full bg-gray-300 border-white border" />
          <div className="w-8 h-8 rounded-full bg-gray-300 border-white border" />
        </div>
      </div>
    </div>
  );
}
