"use client";

import { useTasksQuery } from "@/lib/query/useTasksQuery";
import { TaskColumn } from "./TaskColumn";
import { DateText } from "@/components/common/today-date";

export function TaskBoard() {
  const { data, isLoading } = useTasksQuery();

  const tasks = data || [];

  const todo = tasks.filter((t) => t.status === "todo");
  const inProgress = tasks.filter((t) => t.status === "in_progress");
  const review = tasks.filter((t) => t.status === "review");
  const completed = tasks.filter((t) => t.status === "completed");

  return (
    <div>
      <div className="mb-7">
        <p className="text-xl font-medium">My Tasks</p>
        <DateText showWeekday className="text-sm text-muted-foreground" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-x-2 gap-y-6 lg:gap-6 bg-muted/50 rounded-xl">
        <TaskColumn title="To do" tasks={todo} isLoading={isLoading} />
        <TaskColumn
          title="In progress"
          tasks={inProgress}
          isLoading={isLoading}
        />
        <TaskColumn title="Review" tasks={review} isLoading={isLoading} />
        <TaskColumn title="Completed" tasks={completed} isLoading={isLoading} />
      </div>
    </div>
  );
}
