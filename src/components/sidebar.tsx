"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Settings, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="md:hidden fixed top-12 sm:top-7 md:top-8 right-3 sm:right-4 z-50 p-2"
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? (
          <X className="w-6 h-6 text-gray-700" />
        ) : (
          <Menu className="w-6 h-6 text-gray-700" />
        )}
      </button>

      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <div
        className={cn(
          "md:hidden fixed top-0 right-0 h-screen w-64 bg-white border-l border-gray-200 z-50 transform transition-transform duration-300 ease-in-out",
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center gap-2 p-4 border-b border-gray-200">
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">C</span>
            </div>
            <span className="text-black font-semibold text-base" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>TESTAPP</span>
          </div>

          <nav className="flex-1 px-4 py-4">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors",
                pathname === "/"
                  ? "text-green-600 bg-green-50"
                  : "text-gray-600 hover:bg-gray-100"
              )}
            >
              <LayoutDashboard
                className={cn(
                  "w-5 h-5",
                  pathname === "/" ? "text-green-600" : "text-gray-500"
                )}
              />
              <span className="text-base" style={{ fontFamily: 'Poppins', fontWeight: 400 }}>Dashboard</span>
            </Link>
            <Link
              href="/settings"
              onClick={() => setIsMobileMenuOpen(false)}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                pathname === "/settings"
                  ? "text-green-600 bg-green-50"
                  : "text-gray-600 hover:bg-gray-100"
              )}
            >
              <Settings
                className={cn(
                  "w-5 h-5",
                  pathname === "/settings" ? "text-green-600" : "text-gray-500"
                )}
              />
              <span className="text-base" style={{ fontFamily: 'Poppins', fontWeight: 400 }}>Setting</span>
            </Link>
          </nav>

          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gray-300 rounded-full flex-shrink-0"></div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-900 truncate" style={{ fontFamily: 'Poppins', fontWeight: 500 }}>User R.</p>
                <p className="text-xs text-gray-500 truncate" style={{ fontFamily: 'Poppins', fontWeight: 400 }}>test-mail@email.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden md:flex flex-col h-screen w-48 sm:w-52 md:w-56 lg:w-60 xl:w-64 bg-white border-r border-gray-200 flex-shrink-0">
      <div className="flex items-center gap-2 p-3 sm:p-4 md:p-5 lg:p-6">
        <div className="w-7 h-7 sm:w-8 sm:h-8 bg-orange-500 rounded-full flex items-center justify-center">
          <span className="text-white font-bold text-xs sm:text-sm">C</span>
        </div>
        <span className="text-black font-semibold text-sm sm:text-base md:text-lg" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>TESTAPP</span>
      </div>

      <nav className="flex-1 px-2 sm:px-3 md:px-4">
        <Link
          href="/"
          className={cn(
            "flex items-center gap-2 sm:gap-3 px-2 sm:px-3 md:px-4 py-2 sm:py-2.5 md:py-3 rounded-lg mb-2 transition-colors",
            pathname === "/"
              ? "text-green-600"
              : "text-gray-600 hover:bg-gray-100"
          )}
        >
          <LayoutDashboard
            className={cn(
              "w-4 h-4 sm:w-5 sm:h-5",
              pathname === "/" ? "text-green-600" : "text-gray-500"
            )}
          />
          <span className="text-xs sm:text-sm md:text-base" style={{ fontFamily: 'Poppins', fontWeight: 400 }}>Dashboard</span>
        </Link>
        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-2 sm:gap-3 px-2 sm:px-3 md:px-4 py-2 sm:py-2.5 md:py-3 rounded-lg transition-colors",
            pathname === "/settings"
              ? "text-green-600"
              : "text-gray-600 hover:bg-gray-100"
          )}
        >
          <Settings
            className={cn(
              "w-4 h-4 sm:w-5 sm:h-5",
              pathname === "/settings" ? "text-green-600" : "text-gray-500"
            )}
          />
          <span className="text-xs sm:text-sm md:text-base" style={{ fontFamily: 'Poppins', fontWeight: 400 }}>Setting</span>
        </Link>
      </nav>

      <div className="p-2 sm:p-3 md:p-4 border-t border-gray-200">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gray-300 rounded-full flex-shrink-0"></div>
          <div className="flex-1 min-w-0">
            <p className="text-xs sm:text-sm text-gray-900 truncate" style={{ fontFamily: 'Poppins', fontWeight: 500 }}>User R.</p>
            <p className="text-xs text-gray-500 truncate" style={{ fontFamily: 'Poppins', fontWeight: 400 }}>test-mail@email.com</p>
          </div>
        </div>
      </div>
      </div>
    </>
  );
}

