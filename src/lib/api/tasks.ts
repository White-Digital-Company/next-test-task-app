import { Task } from "@/types/task";
import { api } from "./api";

if (!process.env.NEXT_PUBLIC_API_URL) {
  throw new Error("NEXT_PUBLIC_API_URL is not defined");
}

export async function getTasks(): Promise<Task[]> {
  return api<Task[]>("/tasks", { cache: "no-store" });
}
