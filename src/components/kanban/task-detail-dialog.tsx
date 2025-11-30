"use client";

import { Task } from "@/types/task";
import { format } from "date-fns";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface TaskDetailDialogProps {
  task: Task | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TaskDetailDialog({
  task,
  open,
  onOpenChange,
}: TaskDetailDialogProps) {
  if (!task) return null;

  const dateToFormat = task.dueDate || task.createdAt;
  const formattedDate = dateToFormat
    ? format(new Date(dateToFormat), "d MMMM yyyy")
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
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-medium text-gray-500">
                  {task.category || "Task"}
                </span>
                <Badge
                  variant="outline"
                  className={cn("text-xs font-normal border", statusColor)}
                >
                  {task.status || "todo"}
                </Badge>
              </div>
              <DialogTitle className="text-2xl mb-2">{task.title}</DialogTitle>
              <DialogDescription className="text-base">
                {task.description || "No description provided"}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          <div className="flex items-center gap-4 text-sm">
            {formattedDate && (
              <div className="flex items-center gap-2">
                <span className="text-gray-500">Date:</span>
                <Badge
                  variant="outline"
                  className={cn("text-xs font-normal border", statusColor)}
                >
                  {formattedDate}
                </Badge>
              </div>
            )}
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">Assigned to:</span>
            <div className="flex -space-x-2">
              {avatars.map((avatar) => (
                <Avatar key={avatar.id} className="h-8 w-8 border-2 border-white">
                  <AvatarFallback className="bg-gray-300 text-gray-600 text-xs">
                    {avatar.initials}
                  </AvatarFallback>
                </Avatar>
              ))}
            </div>
          </div>

          {task.createdAt && (
            <div className="text-sm text-gray-500">
              Created: {format(new Date(task.createdAt), "d MMMM yyyy 'at' HH:mm")}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}


