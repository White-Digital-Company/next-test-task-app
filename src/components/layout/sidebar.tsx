"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MOCK_USER } from "@/constants/user";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "hidden md:flex flex-col w-64 h-screen border-r bg-white px-4 py-6 fixed left-0 top-0"
      )}
    >
      <div className="flex items-center mb-10 gap-3">
        <div className="w-10 h-10 rounded-full bg-[#FF9F24] flex items-center justify-center text-white">
          <span
            className="font-medium text-[18px] leading-[100%]"
            style={{ fontFamily: "Poppins" }}
          >
            C
          </span>
        </div>
        <span className="text-lg font-semibold">TESTAPP</span>
      </div>

      <nav className="flex flex-col gap-2">
        <Link
          href="/dashboard"
          className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100"
          )}
          style={
            pathname === "/dashboard" ? { color: "var(--color-green)" } : {}
          }
        >
          <div className="w-[24px] h-[24px] flex items-center justify-center">
            <Image
              src={
                pathname === "/dashboard"
                  ? "/assets/dashboard-green.svg"
                  : "/assets/dashboard-gray.svg"
              }
              alt="Dashboard"
              width={18}
              height={18}
            />
          </div>
          <span>Dashboard</span>
        </Link>

        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100"
          )}
          style={
            pathname === "/settings" ? { color: "var(--color-green)" } : {}
          }
        >
          <div className="w-[24px] h-[24px] flex items-center justify-center">
            <Image
              src={
                pathname === "/settings"
                  ? "/assets/settings-green.svg"
                  : "/assets/settings-gray.svg"
              }
              alt="Settings"
              width={18}
              height={18}
            />
          </div>
          <span>Settings</span>
        </Link>
      </nav>

      <div className="mt-auto flex items-center gap-3 px-3 py-4">
        <div className="w-9 h-9 rounded-full bg-gray-300" />
        <div className="flex flex-col">
          <span className="text-sm font-medium">{MOCK_USER.name}</span>
          <span className="text-xs text-gray-500">{MOCK_USER.email}</span>
        </div>
      </div>
    </aside>
  );
}
