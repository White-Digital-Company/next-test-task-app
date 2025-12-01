import { Task, TaskStatus } from "@/types/task";
import TaskCard from "./task-card";
import EmptySlot from "./empty-slot";

interface TaskColumnProps {
  title: string;
  count: number;
  status: TaskStatus;
  tasks: Task[];
}

export default function TaskColumn({
  title,
  count,
  status,
  tasks,
}: TaskColumnProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <h2 className="font-semibold text-gray-900">{`${title} (${count})`}</h2>
      </div>

      <div className="space-y-4">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
        {Array.from({ length: Math.max(0, 3 - tasks.length) }).map((_, i) => (
          <EmptySlot key={`empty-${status}-${i}`} />
        ))}
      </div>
    </div>
  );
}
