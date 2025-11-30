"use client";

import { Task } from "@/types/task";
import { format } from "date-fns";
import { MoreVertical } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  const dateToFormat = task.dueDate || task.createdAt;
  const formattedDate = dateToFormat
    ? format(new Date(dateToFormat), "d MMMM")
    : null;

  const statusColors: Record<string, string> = {
    todo: "bg-green-100 text-green-700 border-green-200",
    "in-progress": "bg-green-100 text-green-700 border-green-200",
    review: "bg-green-100 text-green-700 border-green-200",
    completed: "bg-gray-100 text-gray-600 border-gray-200",
  };

  const statusColor =
    statusColors[task.status?.toLowerCase() || "todo"] ||
    "bg-green-100 text-green-700 border-green-200";

  const avatars = Array.from({ length: 3 }, (_, i) => ({
    id: `avatar-${i}`,
    initials: `U${i + 1}`,
  }));

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4 mb-3 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium text-gray-500">
              {task.category || "Task"}
            </span>
          </div>
          <h3 className="text-sm font-semibold text-gray-900 mb-2 line-clamp-2">
            {task.title}
          </h3>
          <p className="text-xs text-gray-600 line-clamp-2 mb-3">
            {task.description || ""}
          </p>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <MoreVertical className="h-4 w-4" />
        </button>
      </div>

      <div className="flex items-center justify-between">
        <Badge
          variant="outline"
          className={cn(
            "text-xs font-normal border",
            statusColor
          )}
        >
          {formattedDate || "No date"}
        </Badge>
        <div className="flex -space-x-2">
          {avatars.map((avatar) => (
            <Avatar key={avatar.id} className="h-6 w-6 border-2 border-white">
              <AvatarFallback className="bg-gray-300 text-gray-600 text-xs">
                {avatar.initials}
              </AvatarFallback>
            </Avatar>
          ))}
        </div>
      </div>
    </div>
  );
}

