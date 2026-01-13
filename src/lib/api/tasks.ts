import { apiFetch } from "./client";
import { Task } from "./types";

export function getTasks() {
  return apiFetch<Task[]>("/tasks");
}
