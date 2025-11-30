"use client";

import { Task } from "@/types/task";
import { TaskCard } from "./task-card";

interface KanbanColumnProps {
  title: string;
  status: string;
  tasks: Task[];
  count: number;
}

export function KanbanColumn({ title, tasks, count }: KanbanColumnProps) {
  return (
    <div className="flex-1 min-w-[240px] sm:min-w-[280px] flex-shrink-0">
      <div className="mb-3 sm:mb-4">
        <h3 className="text-xs sm:text-sm font-semibold text-gray-700 mb-1">
          {title} ({count})
        </h3>
      </div>
      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
        {tasks.length < 3 &&
          Array.from({ length: 3 - tasks.length }).map((_, i) => (
            <div
              key={`placeholder-${i}`}
              className="bg-transparent border-2 border-dashed border-gray-300 rounded-lg h-32"
            />
          ))}
      </div>
    </div>
  );
}

