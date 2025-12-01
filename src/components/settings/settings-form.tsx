"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function SettingsForm() {
  const [name, setName] = useState("User Random");
  const [password, setPassword] = useState("");

  const handleSave = () => {
    console.log("Saving:", { name, password });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name" className="text-sm font-medium text-gray-700">
          Name
        </Label>
        <Input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="User Random"
          className="w-full bg-white border-gray-300"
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
          className="w-full bg-white border-gray-300"
        />
        <p className="text-xs text-gray-500 mt-1">
          Your password is between 4 and 12 characters
        </p>
      </div>

      <div className="flex justify-end pt-2">
        <Button
          onClick={handleSave}
          className="bg-green-500 hover:bg-green-600 text-white rounded-md font-medium w-full sm:w-[272px] h-[35px]"
        >
          Save
        </Button>
      </div>
    </div>
  );
}
