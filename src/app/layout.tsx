import "./globals.css";
import { Providers } from "./providers";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "TestApp",
  description: "Test task dashboard built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-[#F6F8FA] text-gray-900 antialiased"
        )}
      >
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
