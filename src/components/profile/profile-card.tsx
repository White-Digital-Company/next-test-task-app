"use client";

import { ProgressAvatar } from "./progress-avatar";

interface ProfileCardProps {
  name: string;
  role: string;
  progress: number;
}

export function ProfileCard({ name, role, progress }: ProfileCardProps) {
  return (
    <div className="text-left">
      <h3 className="font-medium text-[20px] text-[#121212] mb-1">
        My Profile
      </h3>

      <p className="text-[14px] text-[var(--color-emerald-400)] mb-8">
        {progress}% completed your profile
      </p>

      <div className="flex justify-center mb-6">
        <ProgressAvatar size={100} avatarSize={80} progress={progress} />
      </div>

      <h4 className="font-medium text-[16px] text-center mb-[10px]">{name}</h4>

      <p className="text-sm text-[var(--color-silver-chalice-400)] text-center">
        {role}
      </p>
    </div>
  );
}
