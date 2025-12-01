import { Task } from "@/types/task";
import TaskColumn from "./task-column";
import { groupTasksByStatus } from "@/lib/taskUtils";

interface KanbanBoardProps {
  tasks: Task[];
}

export default function KanbanBoard({ tasks }: KanbanBoardProps) {
  const tasksByStatus = groupTasksByStatus(tasks);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <TaskColumn
        title="To do"
        count={tasksByStatus["to-do"].length}
        status="to-do"
        tasks={tasksByStatus["to-do"]}
      />
      <TaskColumn
        title="In progress"
        count={tasksByStatus["in-progress"].length}
        status="in-progress"
        tasks={tasksByStatus["in-progress"]}
      />
      <TaskColumn
        title="Review"
        count={tasksByStatus.review.length}
        status="review"
        tasks={tasksByStatus.review}
      />
      <TaskColumn
        title="Completed"
        count={tasksByStatus.completed.length}
        status="completed"
        tasks={tasksByStatus.completed}
      />
    </div>
  );
}
