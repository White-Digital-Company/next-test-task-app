"use client";

import { Task, TaskStatus } from "@/types/task";
import { TaskCard } from "./task-card";

interface TaskColumnProps {
  title: string;
  tasks: Task[];
  count: number;
  status: TaskStatus;
}

const statusLabels: Record<TaskStatus, string> = {
  "to-do": "To do",
  "in-progress": "In progress",
  review: "Review",
  completed: "Completed",
};

export function TaskColumn({ tasks, count, status }: TaskColumnProps) {
  return (
    <div className="min-w-[260px] sm:min-w-[300px] md:min-w-0 lg:min-w-[280px] flex-1">
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-3">
          <h2 className="text-[16px] font-medium text-[#121212]">
            {statusLabels[status]} ({count})
          </h2>
        </div>
      </div>

      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}
