import { useQuery } from "@tanstack/react-query";
import { apiClient } from "./client";
import type { Task } from "./types";

export function useGetTasks() {
  return useQuery({
    queryKey: ["tasks"],
    queryFn: () => apiClient<Task[]>("/tasks"),
  });
}
