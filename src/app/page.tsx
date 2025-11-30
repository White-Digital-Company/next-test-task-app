"use client";

import { useTasks } from "@/hooks/use-tasks";
import { Task, TaskStatus } from "@/types/task";
import { Sidebar } from "@/components/layout/sidebar";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { KanbanColumn } from "@/components/kanban/kanban-column";
import { format } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";
import { useMemo } from "react";

function KanbanSkeleton() {
  return (
    <div className="flex gap-6 overflow-x-auto pb-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="flex-1 min-w-[280px]">
          <Skeleton className="h-6 w-32 mb-4" />
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, j) => (
              <Skeleton key={j} className="h-40 w-full rounded-lg" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function DashboardPage() {
  const { data: tasks, isLoading, error } = useTasks();

  const groupedTasks = {
    todo: [] as Task[],
    "in-progress": [] as Task[],
    review: [] as Task[],
    completed: [] as Task[],
  };

  if (tasks) {
    tasks.forEach((task) => {
      const status = (task.status?.toLowerCase() || "todo") as TaskStatus;
      if (status in groupedTasks) {
        groupedTasks[status].push(task);
      } else {
        groupedTasks.todo.push(task);
      }
    });
  }

  const { dayName, fullDate } = useMemo(() => {
    const now = new Date();
    return {
      dayName: format(now, "EEEE"),
      fullDate: format(now, "d MMMM yyyy"),
    };
  }, []);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <MobileMenu />
      <Sidebar />
      <main className="flex-1 overflow-auto min-w-0 md:pl-0 pl-16">
        <div className="p-4 sm:p-6 lg:p-8 max-w-full">
          <div className="mb-4 sm:mb-6">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">My Tasks</h1>
            <p className="text-xs sm:text-sm text-gray-600">
              <span className="text-green-600 font-medium">{dayName}</span>
              {", "}
              {fullDate}
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-red-800 text-sm">
                Failed to load tasks. Please try again.
              </p>
            </div>
          )}

          {isLoading ? (
            <KanbanSkeleton />
          ) : (
            <div className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 scrollbar-hide -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
              <KanbanColumn
                title="To do"
                status="todo"
                tasks={groupedTasks.todo}
                count={groupedTasks.todo.length}
              />
              <KanbanColumn
                title="In progress"
                status="in-progress"
                tasks={groupedTasks["in-progress"]}
                count={groupedTasks["in-progress"].length}
              />
              <KanbanColumn
                title="Review"
                status="review"
                tasks={groupedTasks.review}
                count={groupedTasks.review.length}
              />
              <KanbanColumn
                title="Completed"
                status="completed"
                tasks={groupedTasks.completed}
                count={groupedTasks.completed.length}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
