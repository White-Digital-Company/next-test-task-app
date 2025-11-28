import { Task } from "@/types/task";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const getTasks = async (): Promise<Task[]> => {
  const response = await fetch(`${API_URL}/tasks`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch tasks");
  }

  return response.json();
};
