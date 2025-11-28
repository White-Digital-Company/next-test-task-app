"use client";

import { Home, Settings } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function Sidebar() {
  return (
    <aside
      className={cn(
        "hidden md:flex flex-col w-64 min-h-screen border-r bg-white px-4 py-6"
      )}
    >
      {/* Logo */}
      <div className="flex items-center mb-10 gap-3">
        <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center font-bold text-white">
          C
        </div>
        <span className="text-lg font-semibold">TESTAPP</span>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100"
        >
          <Home size={18} />
          <span>Dashboard</span>
        </Link>

        <Link
          href="/settings"
          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100"
        >
          <Settings size={18} />
          <span>Setting</span>
        </Link>
      </nav>

      {/* User */}
      <div className="mt-auto flex items-center gap-3 px-3 py-4 border-t">
        <div className="w-9 h-9 rounded-full bg-gray-300" />
        <div className="flex flex-col">
          <span className="text-sm font-medium">User R.</span>
          <span className="text-xs text-gray-500">user@mail.com</span>
        </div>
      </div>
    </aside>
  );
}
