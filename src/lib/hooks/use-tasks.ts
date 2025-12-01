import { useQuery } from "@tanstack/react-query";
import { getTasks } from "@/lib/api/tasks";
import { Task } from "@/types/task";

export function useTasks() {
  return useQuery<Task[], Error>({
    queryKey: ["tasks"],
    queryFn: getTasks,
  });
}