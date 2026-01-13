"use client";

import { useTasksQuery } from "@/lib/query/useTasksQuery";

export default function Page() {
  const { data, isLoading, error } = useTasksQuery();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error</div>;

  return (
    <pre className="p-4 bg-neutral-100 rounded">
      {JSON.stringify(data, null, 2)}
    </pre>
  );
}
