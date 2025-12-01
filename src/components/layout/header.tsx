"use client";

import { usePathname } from "next/navigation";
import { useFormattedDate } from "@/hooks/useFormattedDate";

const pageTitles: Record<string, string> = {
  "/dashboard": "My Tasks",
  "/settings": "Settings",
};

export default function Header() {
  const pathname = usePathname();
  const title = pageTitles[pathname] || "Page";
  const date = useFormattedDate();

  return (
    <header className="w-full px-6 py-4 flex items-start justify-between">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">{title}</h1>
        {date && (
          <p className="text-sm mt-0.5">
            <span className="text-green-600">{date.weekday}</span>
            <span className="text-gray-500">, {date.dateStr}</span>
          </p>
        )}
      </div>
    </header>
  );
}
