import { Task } from "@/types/task";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Clock, MoreHorizontal } from "lucide-react";

interface TaskCardProps {
  task: Task;
}

export default function TaskCard({ task }: TaskCardProps) {
  const isCompleted = task.status === "completed";
  const badgeColor = isCompleted
    ? "var(--badge-completed-bg)"
    : "var(--color-green)";
  const textColor = isCompleted ? "var(--badge-completed-text)" : "white";

  return (
    <Card className="p-4 bg-white hover:shadow-md transition-shadow border-0 rounded-none w-full lg:w-[260px] h-[216px] flex flex-col">
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-semibold text-gray-900 text-base line-clamp-2 flex-1 pr-2">
          {task.title}
        </h3>
        <button className="text-gray-400 hover:text-gray-600 flex-shrink-0">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      <p className="text-sm text-gray-600 mb-4 line-clamp-3 flex-1">
        {task.description}
      </p>

      <div className="flex items-center justify-between mt-auto">
        <Badge
          variant="secondary"
          className="font-normal rounded-sm w-84px h-28px"
          style={{
            backgroundColor: badgeColor,
            color: textColor,
          }}
        >
          <Clock className="w-3 h-3 mr-1" style={{ color: textColor }} />7 March
        </Badge>

        <div className="flex -space-x-2">
          <Avatar className="w-6 h-6 border-2 border-white">
            <AvatarFallback className="bg-gray-300 text-gray-600 text-xs" />
          </Avatar>
          <Avatar className="w-6 h-6 border-2 border-white">
            <AvatarFallback className="bg-gray-300 text-gray-600 text-xs" />
          </Avatar>
          <Avatar className="w-6 h-6 border-2 border-white">
            <AvatarFallback className="bg-gray-300 text-gray-600 text-xs" />
          </Avatar>
        </div>
      </div>
    </Card>
  );
}
