
import { Clock, MoreHorizontal } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { Task } from "@/lib/api/types"
import { formatDate } from "@/lib/format-date"

interface TaskCardProps {
  task: Task
}

export function TaskCard({ task }: TaskCardProps) {
  const statusOptions = [
    { label: "To do", value: "to-do" as const },
    { label: "In progress", value: "in-progress" as const },
    { label: "Review", value: "review" as const },
    { label: "Completed", value: "completed" as const },
  ]

  const assignees = task.assignees || [];

  return (
    <Card className="border-0 rounded-xl shadow-none h-50 md:h-75 2xl:h-50 gap-2">
      <CardHeader className="pb-1">
        <div className="flex items-start justify-between">
          <h3 className="font-semibold text-base">{task.title}</h3>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-6 w-6 -mr-2">
                <MoreHorizontal className="h-4 w-4 text-secondary" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {statusOptions.map((option) => (
                <DropdownMenuItem
                  key={option.value}
                  disabled={task.status === option.value}
                  className={task.status === option.value ? "bg-gray-100" : ""}
                >
                  {option.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 flex flex-1 flex-col justify-between ">
        <div className="flex-1 max-h-20 md:max-h-30 custom-scrollbar overflow-y-auto min-h-0">
          <p className="text-sm text-gray-600 leading-relaxed ">{task.description}</p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2 items-center justify-between">
          <Button className={`flex items-center gap-1 px-2 py-1 ${task.status == "completed" ? "bg-muted-foreground text-muted hover:bg-muted-foreground" : "bg-primary text-white"} rounded-sm text-xs`}>
            <Clock className="w-4 h-4" />
            <span >{formatDate(task.dueDate)}</span>
          </Button>
          <div className="flex -space-x-2">

            <div className="flex -space-x-1.5">
              {assignees.map((assignee, index) => (
                <img
                  key={index}
                  src={assignee.avatar}
                  width={32}
                  height={32}
                  alt={`Avatar ${index}`}
                  className="ring-white rounded-full ring-1"
                />
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
