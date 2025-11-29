"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function Sidebar() {
  const pathname = usePathname();
  const isDashboard = pathname === "/";
  const isSettings = pathname === "/settings";

  return (
    <aside className="hidden md:flex flex-col h-screen w-64 bg-white border-r border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center">
            <span className="text-white font-bold text-lg">C</span>
          </div>
          <span className="text-xl font-semibold text-gray-900">TESTAPP</span>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <div className="space-y-2">
          <Link
            href="/"
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
              isDashboard
                ? "bg-green-50 text-green-600"
                : "text-gray-700 hover:bg-gray-50"
            )}
          >
            <LayoutDashboard
              className={cn(
                "h-5 w-5",
                isDashboard ? "text-green-600" : "text-gray-500"
              )}
            />
            <span className="font-medium">Dashboard</span>
          </Link>
          <Link
            href="/settings"
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
              isSettings
                ? "bg-green-50 text-green-600"
                : "text-gray-700 hover:bg-gray-50"
            )}
          >
            <Settings
              className={cn(
                "h-5 w-5",
                isSettings ? "text-green-600" : "text-gray-500"
              )}
            />
            <span className="font-medium">Setting</span>
          </Link>
        </div>
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-gray-300 text-gray-600">
              UR
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              User R.
            </p>
            <p className="text-xs text-gray-500 truncate">test-mail@email.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

