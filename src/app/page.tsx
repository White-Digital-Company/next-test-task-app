"use client";

import { Sidebar } from "@/components/layout/sidebar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { TaskColumn } from "@/components/dashboard/task-column";
import { useTasksByStatus } from "@/hooks/useTasks";
import { Skeleton } from "@/components/ui/skeleton";
import { PageHeader } from "@/components/header/page-header";

export default function DashboardPage() {
  const { tasksByStatus, isLoading, error } = useTasksByStatus();

  if (error) {
    return (
      <div className="flex">
        <div className="hidden lg:flex min-h-screen">
          <Sidebar />
        </div>
        <MobileNav />
        <main className="flex-1 p-4 lg:p-8 pt-20 lg:pt-8">
          <div className="text-red-600">
            Error loading tasks: {error.message}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[var(--color-zircon-50-bg)]">
      <div className="hidden lg:block ">
        <Sidebar />
      </div>

      {/* mobile navigation */}
      <MobileNav />

      <main className="flex-1  pr-[52px] pb-[37px] pl-[32px] lg:pt-[40px] lg:pr-[52px] lg:pb-[37px] lg:pl-[32px] pt-20 p-4">
        {/* header */}
        <PageHeader title="My Tasks" />

        {isLoading ? (
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 overflow-x-auto pb-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex-1 min-w-full lg:min-w-[280px]">
                <Skeleton className="h-8 w-32 mb-4" />
                <Skeleton className="h-40 w-full mb-3" />
                <Skeleton className="h-40 w-full mb-3" />
              </div>
            ))}
          </div>
        ) : (
          <div className="dashboard-grid">
            <TaskColumn
              status="to-do"
              tasks={tasksByStatus["to-do"]}
              count={tasksByStatus["to-do"].length}
              title="To do"
            />
            <TaskColumn
              status="in-progress"
              tasks={tasksByStatus["in-progress"]}
              count={tasksByStatus["in-progress"].length}
              title="In progress"
            />
            <TaskColumn
              status="review"
              tasks={tasksByStatus["review"]}
              count={tasksByStatus["review"].length}
              title="Review"
            />
            <TaskColumn
              status="completed"
              tasks={tasksByStatus["completed"]}
              count={tasksByStatus["completed"].length}
              title="Completed"
            />
          </div>
        )}
      </main>
    </div>
  );
}
