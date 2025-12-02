"use client";

import { Task } from "@/types/task";
import { Clock, MoreVertical } from "lucide-react";
import { cn } from "@/lib/utils";

interface TaskCardProps {
  task: Task;
}

function formatDueDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    const day = date.getDate();
    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    const month = months[date.getMonth()];
    return `${day} ${month}`;
  } catch {
    return dateString;
  }
}

export function TaskCard({ task }: TaskCardProps) {
  const isCompleted = task.status === "completed";
  const dateColor = isCompleted ? "text-gray-400" : "text-green-600";
  const formattedDate = formatDueDate(task.dueDate);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 mb-3 shadow-sm">
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-gray-900 pr-2 flex-1">{task.title}</h3>
        <button className="text-gray-400 hover:text-gray-600 flex-shrink-0">
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>
      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
        {task.description}
      </p>
      <div className="flex items-center justify-between">
        <div className={cn("flex items-center gap-1 text-sm", dateColor)}>
          <Clock className="w-4 h-4" />
          <span>{formattedDate}</span>
        </div>
        <div className="flex -space-x-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="w-6 h-6 bg-gray-300 rounded-full border-2 border-white"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

