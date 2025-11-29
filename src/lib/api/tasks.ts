import { Task } from "@/types/task";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://683857ff2c55e01d184cee44.mockapi.io/api/v1";

export async function fetchTasks(): Promise<Task[]> {
  const response = await fetch(`${API_URL}/tasks`, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch tasks");
  }

  return response.json();
}

export async function fetchTaskById(id: string): Promise<Task> {
  const response = await fetch(`${API_URL}/tasks/${id}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch task with id: ${id}`);
  }

  return response.json();
}

