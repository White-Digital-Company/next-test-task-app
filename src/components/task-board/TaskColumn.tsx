"use client";
import { Task } from "@/lib/api/types";
import { TaskCard } from "./TaskCard";
import { EmptyTaskCard } from "./EmptyTaskCard";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { TaskCardSkeleton } from "./TaskCardSkeleton";

const MIN_VISUAL_ITEMS = 3;

type TaskColumnProps = {
  title: string;
  tasks: Task[];
  isLoading: boolean;
};

export function TaskColumn({ title, tasks, isLoading }: TaskColumnProps) {
  const isDesktop = useMediaQuery("(min-width: 767px)");
  const SKELETON_COUNT = isDesktop ? 3 : 1;

  const emptySlots =
    !isLoading && isDesktop && tasks.length < MIN_VISUAL_ITEMS
      ? MIN_VISUAL_ITEMS - tasks.length
      : 0;

  return (
    <div>
      <p className="mb-3 text-base">
        {title} {!isLoading && `(${tasks.length})`}
      </p>

      <div className="space-y-3">
        {isLoading &&
          Array.from({ length: SKELETON_COUNT }).map((_, index) => (
            <TaskCardSkeleton key={`skeleton-${index}`} />
          ))}

        {!isLoading &&
          tasks.map((task) => <TaskCard key={task.id} task={task} />)}

        {!isLoading &&
          Array.from({ length: emptySlots }).map((_, index) => (
            <EmptyTaskCard key={`empty-${index}`} />
          ))}
      </div>
    </div>
  );
}
