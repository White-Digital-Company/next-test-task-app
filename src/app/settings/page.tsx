"use client";

import { Sidebar } from "@/components/layout/sidebar";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { format } from "date-fns";
import { useState, useMemo } from "react";

export default function SettingsPage() {
  const [name, setName] = useState("User Random");
  const [password, setPassword] = useState("");

  const { dayName, fullDate } = useMemo(() => {
    const now = new Date();
    return {
      dayName: format(now, "EEEE"),
      fullDate: format(now, "d MMMM yyyy"),
    };
  }, []);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <MobileMenu />
      <Sidebar />
      <div className="flex-1 flex overflow-hidden min-w-0">
        <main className="flex-1 overflow-auto min-w-0 md:pl-0 pl-16">
          <div className="p-4 sm:p-6 lg:p-8 w-full max-w-full">
            <div className="mb-6 sm:mb-8">
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Settings</h1>
              <p className="text-xs sm:text-sm text-gray-600">
                <span className="text-green-600 font-medium">{dayName}</span>
                {", "}
                {fullDate}
              </p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 space-y-4 sm:space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-medium text-gray-700">
                  Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full"
                />
                <p className="text-xs text-gray-500">
                  Your password is between 4 and 12 characters.
                </p>
              </div>

              <div className="flex justify-end pt-4">
                <Button className="bg-green-600 hover:bg-green-700 text-white px-6">
                  Save
                </Button>
              </div>
            </div>
          </div>
        </main>

        <aside className="hidden lg:flex flex-col w-80 bg-white border-l border-gray-200 p-6">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">My Profile</h2>
            
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-green-600">
                  75% completed your profile
                </span>
              </div>
              <Progress value={75} className="h-2 bg-gray-200 [&>div]:bg-green-600" />
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-lg font-semibold text-gray-900 mb-1">
                  User R.
                </p>
                <p className="text-sm text-gray-600">
                  Developer at White Digital
                </p>
              </div>
            </div>
          </div>

          <div className="mt-auto pt-6 border-t border-gray-200">
            <Button
              variant="destructive"
              className="w-full bg-red-600 hover:bg-red-700 text-white"
            >
              Logout
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}

