"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Sidebar } from "./sidebar";
import { LogoIcon } from "../icons/LogoIcon";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b z-40 flex items-center px-4">
        <button onClick={() => setIsOpen(true)} className="p-2 rounded-lg">
          <Menu className="w-6 h-6" />
        </button>
        <div className="ml-3 flex items-center gap-2">
          <LogoIcon className="w-8 h-8" />
          <span className="font-bold text-[20px]">TESTAPP</span>
        </div>
      </div>

      {/* mobile sidebar*/}
      {isOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 bg-black/50 z-50"
            onClick={() => setIsOpen(false)}
          />
          <div className="lg:hidden fixed left-0 top-0 bottom-0 z-50 w-64 transform transition-transform ">
            <Sidebar className="flex w-64 min-h-screen" />
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-10  rounded-lg "
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </>
      )}
    </>
  );
}
