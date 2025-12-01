"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { MOCK_USER } from "@/constants/user";
import ProgressCircle from "@/components/ui/progress-circle";

export default function ProfileSidebar() {
  const handleLogout = () => {
    console.log("Logout");
  };

  return (
    <aside className="hidden lg:flex flex-col w-80 min-h-screen bg-white border-l border-gray-200">
      <div className="flex-1 p-6">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="w-full text-left">
            <h3 className="text-base font-semibold text-gray-900">
              My Profile
            </h3>
            <p className="text-sm text-green-600 mt-1">
              {MOCK_USER.profileCompletion}% completed your profile
            </p>
          </div>

          <div className="relative mt-8">
            <ProgressCircle progress={MOCK_USER.profileCompletion} />

            <div className="absolute inset-0 flex items-center justify-center">
              <Avatar className="w-28 h-28 border-4 border-white shadow-sm">
                <AvatarFallback className="bg-gray-300" />
              </Avatar>
            </div>
          </div>

          <div className="pt-4">
            <h4 className="font-semibold text-gray-900 text-lg">
              {MOCK_USER.name}
            </h4>
            <p className="text-sm text-gray-500 mt-1">{MOCK_USER.role}</p>
          </div>
        </div>
      </div>

      <div className="p-6 border-t border-gray-200 space-y-4">
        <Button
          onClick={handleLogout}
          variant="destructive"
          className="w-full bg-[#D23D3D] hover:bg-[#B22B2B] text-white font-medium"
        >
          Logout
        </Button>
      </div>
    </aside>
  );
}
