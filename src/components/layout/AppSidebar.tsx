"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { LayoutGrid, Settings } from "lucide-react";

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar className="hidden md:flex">
      <SidebarContent className="px-7 py-14">
        <SidebarGroup>
          <div className="flex items-center gap-3 font-semibold text-foreground text-xl">
            <div className="h-8 w-8 rounded-full bg-orange-400 text-white flex items-center justify-center">
              C
            </div>
            TESTAPP
          </div>

          <SidebarGroupContent className="pt-10">
            <SidebarMenu>
              <NavItem href="/" active={pathname === "/"}>
                <LayoutGrid />
                <span>Dashboard</span>
              </NavItem>
              <NavItem href="/settings" active={pathname === "/settings"}>
                <Settings />
                <span>Settings</span>
              </NavItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="px-7 py-9">
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8 bg-gray-400"></Avatar>

          <div className="text-sm">
            <div className="font-medium leading-none text-xs text-foreground mb-1">
              User R.
            </div>
            <div className="text-muted-foreground text-[10px]">
              test-mail@email.com
            </div>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

function NavItem({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild isActive={active}>
        <Link href={href}>{children}</Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}
