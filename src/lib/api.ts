import { Task } from "@/types/task";

const getApiUrl = () => {
  const envUrl = process.env.NEXT_PUBLIC_API_URL;
  const defaultUrl = "https://683857ff2c55e01d184cee44.mockapi.io/api/v1";
  
  if (!envUrl) {
    return defaultUrl;
  }
  
  let url = envUrl.replace(/\/$/, "").replace(/\/tasks$/, "");
  url = url.replace(/\/api\/v(\/|$)/g, "/api/v1$1");
  
  if (!url.includes("/api/v1")) {
    return defaultUrl;
  }
  
  return url;
};

const API_URL = getApiUrl();

export async function fetchTasks(): Promise<Task[]> {
  let url = `${API_URL}/tasks`;
  url = url.replace(/\/api\/v\/tasks$/, "/api/v1/tasks");
  
  const response = await fetch(url, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch tasks: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  
  return data.map((item: any) => {
    let status = item.status || "todo";
    if (status === "in-progress") {
      status = "inProgress";
    } else if (status === "to-do") {
      status = "todo";
    }
    
    return {
      id: item.id || item._id || String(Math.random()),
      title: item.title || item.name || "Untitled Task",
      description: item.description || item.desc || "",
      dueDate: item.dueDate || item.due_date || item.date || new Date().toISOString(),
      status: status as "todo" | "inProgress" | "review" | "completed",
      assignees: item.assignees || item.assignedTo || [],
    };
  });
}

