import "./globals.css";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";

import { ReactNode } from "react";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { Providers } from "./providers";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} bg-muted font-sans`}>
        <Providers>
          <div className="flex min-h-screen">
            <SidebarProvider>
              <AppSidebar />
              <SidebarInset>{children}</SidebarInset>
            </SidebarProvider>
          </div>
        </Providers>
      </body>
    </html>
  );
}
