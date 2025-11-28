import { useQuery } from "@tanstack/react-query";
import { getTasks } from "@/lib/api/tasks";
import { Task, TasksByStatus } from "@/types/task";

export const useTasks = () => {
  return useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
  });
};

export const useTasksByStatus = () => {
  const { data: tasks, ...rest } = useTasks();

  const tasksByStatus: TasksByStatus = {
    "to-do": [],
    "in-progress": [],
    "review": [],
    "completed": [],
  };

  tasks?.forEach((task) => {
    tasksByStatus[task.status].push(task);
  });

  return {
    tasksByStatus,
    ...rest,
  };
};
