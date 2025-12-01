"use client";

import KanbanBoard from "@/components/dashboard/kanban-board";
import { useTasks } from "@/lib/hooks/use-tasks";

export default function Dashboard() {
  const { data: tasks, isLoading, error } = useTasks();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-500">Loading tasks...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-red-500">Error loading tasks</p>
      </div>
    );
  }

  return <KanbanBoard tasks={tasks || []} />;
}
