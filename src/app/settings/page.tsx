"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function formatDate(date: Date): { dayName: string; date: string } {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  const dayName = days[date.getDay()];
  const day = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  
  return {
    dayName,
    date: `${day} ${month} ${year}`
  };
}

export default function Settings() {
  const [name, setName] = useState("User Random");
  const [password, setPassword] = useState("");
  const { dayName, date: dateStr } = formatDate(new Date());
  const profileCompletion = 75;

  const handleSave = () => {
  };

  const handleLogout = () => {
  };

  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (profileCompletion / 100) * circumference;

  return (
    <div className="flex h-full bg-gray-50 w-full overflow-hidden">
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden w-full min-w-0">
        <div className="flex-1 overflow-auto p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8 pt-14 md:pt-3 sm:pt-4 md:pt-5 lg:pt-6 xl:pt-8 w-full min-w-0">
          <div className="mb-4 sm:mb-5 md:mb-6 lg:mb-8 relative pr-12 md:pr-0">
            <h1 className="text-xl sm:text-2xl md:text-2.5xl lg:text-3xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 500, color: '#121212' }}>Settings</h1>
            <p className="text-xs sm:text-sm">
              <span style={{ fontFamily: 'Poppins', fontWeight: 400, color: '#64C882' }}>{dayName}</span>
              <span style={{ fontFamily: 'Poppins', fontWeight: 400, color: '#AAAAAA' }}>, {dateStr}</span>
            </p>
          </div>

          <div className="w-full">
            <div className="mb-4 sm:mb-5 md:mb-6">
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
                Name
              </label>
              <Input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="User Random"
                className="w-full h-10 sm:h-11 md:h-12 px-3 sm:px-4 border border-gray-300 rounded-lg text-sm sm:text-base"
              />
            </div>

            <div className="mb-4 sm:mb-5 md:mb-6">
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
                Password
              </label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full h-10 sm:h-11 md:h-12 px-3 sm:px-4 border border-gray-300 rounded-lg mb-1.5 sm:mb-2 text-sm sm:text-base"
              />
              <p className="text-xs sm:text-sm text-gray-500">
                Your password is between 4 and 12 characters
              </p>
            </div>

            <div className="flex justify-end">
              <Button 
                onClick={handleSave}
                className="bg-green-500 hover:bg-green-600 text-white px-6 sm:px-8 md:px-12 lg:px-16 h-9 sm:h-10 md:h-11 rounded-md font-medium text-xs sm:text-sm md:text-base"
              >
                Save
              </Button>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-64 xl:w-72 2xl:w-80 bg-white p-4 sm:p-5 md:p-6 lg:p-7 xl:p-8 overflow-auto flex flex-col flex-shrink-0 border-t lg:border-t-0 lg:border-l border-gray-200">
          <h2 className="text-lg sm:text-xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 500, color: '#121212' }}>My Profile</h2>
          <p className="text-green-600 text-xs sm:text-sm mb-4 sm:mb-6 md:mb-8" style={{ fontFamily: 'Poppins', fontWeight: 400 }}>
            {profileCompletion}% completed your profile
          </p>

          <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 mx-auto mb-4 sm:mb-5 md:mb-6">
            <svg className="transform -rotate-90 w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r={40}
                stroke="#e5e7eb"
                strokeWidth="6"
                fill="none"
              />
              <circle
                cx="50"
                cy="50"
                r={40}
                stroke="#22c55e"
                strokeWidth="6"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                className="transition-all duration-300"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 bg-gray-300 rounded-full"></div>
            </div>
          </div>

          <div className="text-center mb-4 sm:mb-6 md:mb-8">
            <h3 className="text-base sm:text-lg mb-1" style={{ fontFamily: 'Poppins', fontWeight: 500, color: '#121212' }}>User R.</h3>
            <p className="text-xs sm:text-sm text-gray-500" style={{ fontFamily: 'Poppins', fontWeight: 400 }}>Developer at White Digital</p>
          </div>

          <div className="mt-auto">
            <Button
              className="w-full bg-red-500 hover:bg-red-600 text-white h-9 sm:h-10 md:h-11 rounded-md font-medium text-xs sm:text-sm md:text-base"
              onClick={handleLogout}
            >
              Logout
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
