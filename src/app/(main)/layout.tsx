"use client";

import Sidebar from "@/components/layout/sidebar";
import RightSidebar from "@/components/layout/profile-sidebar";
import Header from "@/components/layout/header";
import { usePathname } from "next/navigation";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const showRightSidebar = pathname === "/settings";

  return (
    <div className="flex min-h-screen bg-app">
      <Sidebar />

      <div className="flex flex-col flex-1 md:ml-64">
        <Header />
        <main className="p-6 flex-1">{children}</main>
      </div>

      {showRightSidebar && <RightSidebar />}
    </div>
  );
}
