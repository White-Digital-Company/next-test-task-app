import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Task } from "@/lib/api/types";
import { Clock } from "lucide-react";
import { MoreHorizontal } from "lucide-react";
import { DateText } from "../common/today-date";

export function TaskCard({ task }: { task: Task }) {
  return (
    <Card className="shadow-none min-h-[216px]">
      <CardContent className=" h-full flex flex-1 flex-col justify-between">
        <div className="mb-5">
          <div className="flex justify-between w-full">
            <h3 className="text-sm font-medium mb-6">{task.title}</h3>
            <MoreHorizontal className="h-5 w-5 text-muted-foreground" />
          </div>
          <p className="text-xs text-muted-foreground leading-[1.7] line-clamp-3">
            {task.description}
          </p>
        </div>

        <div className="flex items-center justify-between flex-wrap gap-2">
          <Badge className="text-xs rounded-sm p-2">
            <Clock className="h-4 w-4" />
            {task.dueDate && (
              <DateText date={task.dueDate} className="text-xs" />
            )}
          </Badge>

          {task.assignees?.length > 0 && (
            <div className="flex -space-x-2">
              {task.assignees.map((assignee) => (
                <Avatar
                  key={assignee.id}
                  className="h-8 w-8 border border-white"
                >
                  <AvatarImage src={assignee.avatar} alt={assignee.name} />
                  <AvatarFallback className="bg-grey-400"></AvatarFallback>
                </Avatar>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
