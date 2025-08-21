import { useDroppable } from '@dnd-kit/core';
import { ReactNode } from 'react';

export default function DroppableCell({ id, children }: { id: string; children?: ReactNode }) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={`h-[216px] w-full border-2 rounded-[8px] border-dashed flex items-center justify-center transition-colors ${
        isOver ? 'border-primary ' : 'border-gray-300'
      }`}
    >
      {children}
    </div>
  );
}
