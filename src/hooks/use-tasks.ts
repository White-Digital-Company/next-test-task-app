import { useQuery } from "@tanstack/react-query";
import { fetchTasks, fetchTaskById } from "@/lib/api/tasks";
import { Task } from "@/types/task";

export function useTasks() {
  return useQuery<Task[]>({
    queryKey: ["tasks"],
    queryFn: fetchTasks,
    staleTime: 1000 * 60, // 1 minute
  });
}

export function useTask(id: string) {
  return useQuery<Task>({
    queryKey: ["task", id],
    queryFn: () => fetchTaskById(id),
    enabled: !!id,
    staleTime: 1000 * 60, // 1 minute
  });
}


