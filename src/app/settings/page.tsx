"use client";

import { Sidebar } from "@/components/layout/sidebar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { PageHeader } from "@/components/header/page-header";
import { ProfileCard } from "@/components/profile/profile-card";

export default function SettingsPage() {
  const [name, setName] = useState("User Random");
  const [password, setPassword] = useState("");

  const handleSave = () => {
    console.log("Saving...", { name, password });
  };

  const handleLogout = () => {
    console.log("Logging out...");
  };

  return (
    <div className="flex min-h-screen bg-[var(--color-zircon-50-bg)]">
      <div className="hidden lg:flex min-h-screen">
        <Sidebar />
      </div>
      <MobileNav />

      <div className="flex-1 flex flex-col lg:flex-row">
        {/* left column - settings form */}
        <div className="flex-1 p-4 lg:p-8 pt-20 lg:pt-8">
          <PageHeader title="Settings" />

          <div className="space-y-6">
            <div>
              <label className="block text-xs font-semibold mb-2 text-[var(--color-stormdust-500)]">
                Name
              </label>

              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="User Random"
                className="h-12 bg-white "
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-2 text-[var(--color-stormdust-500)]">
                Password
              </label>

              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="h-12 bg-white"
              />
              <p className="text-xs mt-2 text-[var(--color-stormdust-500)]">
                Your password is between 4 and 12 characters
              </p>
            </div>

            <div className="flex justify-center lg:justify-end">
              <Button
                onClick={handleSave}
                className="w-full lg:w-[272px] h-[35px] rounded-[4px] text-[var(--color-white)] font-bold"
              >
                Save
              </Button>
            </div>
          </div>
        </div>

        {/* right panel - profile*/}
        <div className="hidden lg:flex lg:flex-col lg:w-80 bg-white border-l p-8">
          <ProfileCard
            name="User R."
            role="Developer at White Digital"
            progress={75}
          />

          <div className="flex-1"></div>

          <Button
            onClick={handleLogout}
            variant="destructive"
            className="w-full h-12 font-medium cursor-pointer"
          >
            Logout
          </Button>
        </div>

        {/* mobile */}
        <div className="lg:hidden p-4 space-y-6">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <ProfileCard
              name="User R."
              role="Developer at White Digital"
              progress={75}
            />
          </div>

          <Button
            onClick={handleLogout}
            variant="destructive"
            className="w-full h-12 font-medium cursor-pointer"
          >
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}
