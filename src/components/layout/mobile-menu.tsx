"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Settings, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isDashboard = pathname === "/";
  const isSettings = pathname === "/settings";

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button className="md:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md border border-gray-200">
          <Menu className="h-6 w-6 text-gray-700" />
        </button>
      </SheetTrigger>
      <SheetContent side="left" className="w-64 p-0">
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">C</span>
                </div>
                <span className="text-xl font-semibold text-gray-900">TESTAPP</span>
              </div>
              <button onClick={() => setOpen(false)}>
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>
          </div>

          <nav className="flex-1 p-4">
            <div className="space-y-2">
              <Link
                href="/"
                onClick={() => setOpen(false)}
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
                onClick={() => setOpen(false)}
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
        </div>
      </SheetContent>
    </Sheet>
  );
}

