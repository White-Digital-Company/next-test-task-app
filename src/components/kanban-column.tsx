"use client";

import { Task } from "@/types/task";
import { TaskCard } from "./task-card";
import { EmptyTaskCard } from "./empty-task-card";

interface KanbanColumnProps {
  title: string;
  count: number;
  tasks: Task[];
  maxEmptyCards?: number;
}

export function KanbanColumn({
  title,
  count,
  tasks,
  maxEmptyCards = 2,
}: KanbanColumnProps) {
  const emptyCardsCount = Math.max(0, maxEmptyCards - tasks.length);

  return (
    <div className="flex-1 min-w-[280px]">
      <h2 className="text-base font-semibold text-gray-900 mb-4">
        {title} ({count})
      </h2>
      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
        {Array.from({ length: emptyCardsCount }).map((_, index) => (
          <EmptyTaskCard key={`empty-${index}`} />
        ))}
      </div>
    </div>
  );
}

