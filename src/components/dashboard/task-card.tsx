"use client";

import { Task } from "@/types/task";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ClockIcon } from "@/components/icons/ClockIcon";
import { DotsIcon } from "@/components/icons/DotsIcon";
import { format } from "date-fns";

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  const badgeVariant = task.status === "completed" ? "taskGray" : "task";

  return (
    <Card className="px-4 py-6 mb-6 min-w-[260px] h-[216px] flex flex-col justify-between ">
      <div>
        <div className="flex items-start justify-between">
          <h3 className="font-medium text-base text-card-foreground">
            {task.title}
          </h3>
          <button className="text-gray-400 hover:text-gray-600 transition-colors">
            <DotsIcon className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-gray-600 mt-4 line-clamp-2 leading-relaxed">
          {task.description}
        </p>
      </div>

      <div className="flex items-center justify-between">
        <Badge variant={badgeVariant} className="gap-2">
          <ClockIcon className="w-3 h-3" />
          <span className="text-xs font-normal">
            {format(new Date(task.createdAt), "d MMMM")}
          </span>
        </Badge>

        <div className="flex -space-x-2">
          <Avatar className="w-7 h-7 border border-white">
            <AvatarFallback className="bg-gray-300"></AvatarFallback>
          </Avatar>
          <Avatar className="w-7 h-7 border border-white">
            <AvatarFallback className="bg-gray-400"></AvatarFallback>
          </Avatar>
          <Avatar className="w-7 h-7 border border-white">
            <AvatarFallback className="bg-gray-500"></AvatarFallback>
          </Avatar>
        </div>
      </div>
    </Card>
  );
}
