import { Task } from '@/queries/tasks/types';
import DroppableCell from '@/components/kanban/DroppableCell';
import DraggableCard from '@/components/kanban/DraggableCard';
import { Skeleton } from '@/components/ui';

interface ColumnProps {
  title: string;
  colIdx: number;
  taskIds: (string | null)[];
  tasks: Task[];
  isLoading?: boolean;
}

export default function Column({ title, colIdx, taskIds, tasks, isLoading }: ColumnProps) {
  const displayTitle = title.replace('-', ' ');

  return (
    <div>
      <h2 className="font-medium mb-4 flex items-center gap-2 capitalize">
        {displayTitle} ({taskIds.filter(Boolean).length})
      </h2>

      <div className="grid grid-cols-1 gap-4">
        {isLoading
          ? Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-[216px] w-full rounded-[8px]" />
            ))
          : taskIds.map((taskId, cellIdx) => {
              const task = tasks.find(t => t.id === taskId);
              return (
                <DroppableCell key={cellIdx} id={`${colIdx}-${cellIdx}`}>
                  {task && <DraggableCard {...task} />}
                </DroppableCell>
              );
            })}
      </div>
    </div>
  );
}
