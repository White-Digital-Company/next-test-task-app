"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useIsMobile } from "@/hooks/use-mobile"

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!isMobile) {
      setIsOpen(true)
    } else {
      setIsOpen(false)
    }
  }, [isMobile])

  useEffect(() => {
    if (isMobile) {
      document.body.style.overflow = isOpen ? "hidden" : ""
    } else {
      document.body.style.overflow = ""
    }

    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen, isMobile])

  useEffect(() => {
    if (isMobile) setIsOpen(false)
  }, [pathname, isMobile])


  return (
    <>
      {isMobile && (
        <div className="fixed top-0 w-full z-40 p-2 text-lg bg-white">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(true)}
          >
            <Menu className="h-6 w-6" />
            <span className="sr-only">Open menu</span>
          </Button>
        </div>

      )}

      {/* Backdrop */}
      {isMobile && isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={cn(
        "fixed md:static flex flex-col top-0 left-0 h-full md:h-auto p-7 w-64 bg-white z-50 transform transition-transform duration-300 ease-in-out",
        !isMobile ? "translate-x-0" : isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-chart-1 flex items-center justify-center">
              <span className="text-white font-medium text-lg">C</span>
            </div>
            <span className="font-semibold text-xl">TESTAPP</span>
          </div>

          {isMobile && (
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
              <X className="h-6 w-6" />
              <span className="sr-only">Close menu</span>
            </Button>
          )}
        </div>

        <nav className="flex-1 space-y-2">
          <Link
            href="/"
            className={cn(
              "flex items-center gap-3 py-1 rounded-lg transition-colors",
              pathname === "/" ? "text-primary" : "text-secondary",
            )}
          >
            <svg className={pathname === "/" ? "stroke-primary" : "stroke-secondary"} width="24" height="24" viewBox="0 0 19 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4.35 7.74999C2.45 7.74999 0.75 6.14999 0.75 4.14999C0.75 2.14999 2.45 0.649994 4.35 0.649994C6.25 0.649994 7.85 2.24999 7.85 4.14999C7.85 6.14999 6.25 7.74999 4.35 7.74999Z" strokeWidth="1.3" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M5.95002 17.35H2.65002C1.65002 17.35 0.650024 16.55 0.650024 15.55V12.25C0.650024 11.15 1.55002 10.35 2.65002 10.35H5.95002C6.95002 10.35 7.85002 11.15 7.85002 12.25V15.55C7.85002 16.45 6.95002 17.35 5.95002 17.35Z" strokeWidth="1.3" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M15.65 17.35H12.35C11.35 17.35 10.45 16.55 10.45 15.45V2.54999C10.45 1.54999 11.25 0.649994 12.35 0.649994H15.65C16.65 0.649994 17.55 1.44999 17.55 2.54999V15.45C17.55 16.45 16.65 17.35 15.65 17.35Z" strokeWidth="1.3" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>

            <span className="text-sm">Dashboard</span>
          </Link>
          <Link
            href="/settings"
            className={cn(
              "flex items-center gap-3 py-1 rounded-lg transition-colors",
              pathname === "/settings" ? "text-primary" : "text-secondary ",
            )}
          >
            <svg className={pathname === "/settings" ? "stroke-primary" : "stroke-secondary"} width="24" height="24" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16.5917 5.68219C16.6109 5.66078 16.629 5.63799 16.6449 5.6141C16.7538 5.45078 16.7679 5.24102 16.6746 5.06833C16.278 4.33416 15.8176 3.71076 15.2492 3.15375C15.056 2.96444 14.7629 2.92903 14.521 3.04999C13.021 3.94999 11.121 3.04999 10.821 1.24999C10.7599 1.00573 10.5639 0.816682 10.3162 0.771372C9.94523 0.703499 9.55986 0.649994 9.12097 0.649994C8.66888 0.649994 8.33034 0.706768 7.977 0.777538C7.76986 0.819027 7.62097 1.00206 7.62097 1.21332C7.62097 1.23773 7.61898 1.26241 7.61466 1.28643C7.29526 3.0621 5.41082 3.9439 3.92097 3.04999C3.67904 2.92903 3.38574 2.96428 3.1953 3.15637C2.63106 3.72552 2.17327 4.39307 1.7786 5.07239C1.68011 5.24192 1.68931 5.45251 1.79806 5.61563C1.81331 5.6385 1.83062 5.66029 1.84894 5.68078C3.01305 6.9829 2.5084 9.05471 0.920972 9.64999C0.745198 9.70858 0.632285 9.88047 0.65241 10.0647C0.748897 10.9477 0.916212 11.8184 1.20635 12.5728C1.27184 12.7431 1.43854 12.85 1.62097 12.85C3.31435 12.7504 4.71006 14.3376 4.22673 16.0301C4.22299 16.0432 4.21791 16.0561 4.21181 16.0683C4.15992 16.1721 4.19329 16.2985 4.2909 16.3613C5.11309 16.8899 6.01646 17.3272 7.00102 17.5269C7.07599 17.5421 7.15325 17.5177 7.20733 17.4636C7.21641 17.4546 7.22479 17.4446 7.23233 17.4342C8.23332 16.0548 10.3103 16.0553 11.3106 17.4356C11.3175 17.4451 11.3251 17.4542 11.3335 17.4625C11.3876 17.5166 11.4666 17.5377 11.5403 17.5169C12.5541 17.2316 13.4787 16.8539 14.2341 16.2242C14.2816 16.1846 14.2839 16.1129 14.2402 16.0693C14.2276 16.0566 14.2182 16.0408 14.2133 16.0236C13.7344 14.3335 15.0303 12.7505 16.821 12.85C17.0022 12.85 17.1657 12.7399 17.23 12.5705C17.5376 11.7595 17.7673 10.9425 17.8128 10.0661C17.8225 9.87751 17.7001 9.70971 17.521 9.64999C15.9341 8.95575 15.4293 6.98278 16.5917 5.68219Z" strokeWidth="1.3" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9.43961 12.4419C11.1474 12.3213 12.4341 10.839 12.3134 9.13122C12.1928 7.42341 10.7106 6.13676 9.00277 6.25738C7.29497 6.37801 6.00831 7.86025 6.12894 9.56805C6.24957 11.2759 7.7318 12.5625 9.43961 12.4419Z" strokeWidth="1.3" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-sm">Setting</span>
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Image
            src="/user-logo.png"
            width={32}
            height={32}
            alt="An image of user profile"
          />

          <div className="flex-1 min-w-0">
            <p className="font-medium text-xs">User R.</p>
            <p className="text-[0.625rem] text-secondary truncate">test-mail@email.com</p>
          </div>
        </div>
      </aside>
    </>

  )
}
