"use client";

import { useTasksQuery } from "@/lib/query/useTasksQuery";
import { TaskBoard } from "@/components/task-board/TaskBoard";

export default function Page() {
  const { error } = useTasksQuery();

  if (error)
    return (
      <div className="flex w-full h-full justify-center items-center text-red-500">
        <p>Error</p>
      </div>
    );

  return (
    <div className="p-6">
      <TaskBoard />
    </div>
  );
}
