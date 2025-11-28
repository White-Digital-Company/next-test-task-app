"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DashboardIcon } from "@/components/icons/DashboardIcon";
import { SettingsIcon } from "@/components/icons/SettingsIcon";
import { LogoIcon } from "@/components/icons/LogoIcon";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

type SidebarProps = {
  className?: string;
};

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "Dashboard", icon: DashboardIcon },
    { href: "/settings", label: "Setting", icon: SettingsIcon },
  ];

  return (
    <aside
      className={cn(
        "w-[221px] font-sans bg-white flex flex-col min-h-screen",
        className
      )}
    >
      {/* logo */}
      <div className="pt-[55px] pl-[28px] pb-[40px] flex items-center gap-[12px]">
        <LogoIcon className="w-8 h-8" />
        <span className="font-bold text-[20px]">TESTAPP</span>
      </div>

      {/* navigation */}
      <nav className="flex-1 px-4 pl-[28px]">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 py-3 rounded-lg mb-1 transition-colors",
                isActive
                  ? "text-emerald-400"
                  : "text-[var(--color-silver-chalice)]"
              )}
            >
              <Icon
                className={cn(
                  "w-5 h-5",
                  isActive
                    ? "text-emerald-400"
                    : "text-[var(--color-silver-chalice)]"
                )}
              />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* user profile */}
      <div className="p-4 pb-[37px] pl-[28px] ">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback className="bg-[var(--color-silver-300)]">
              UR
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-[12px] font-medium truncate">User R.</p>
            <p className="text-[10px] text-[var(--color-silver-chalice-400)] truncate">
              test-mail@gmail.com
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
