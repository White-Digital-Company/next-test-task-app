"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface ProgressAvatarProps {
  size?: number;
  avatarSize?: number;
  progress?: number;
  color?: string;
}

export function ProgressAvatar({
  size = 100,
  avatarSize = 80,
  progress = 75,
  color = "#64c882",
}: ProgressAvatarProps) {
  const radius = size / 2 - 4;
  const circumference = 2 * Math.PI * radius;

  const offset = circumference - (progress / 100) * circumference;

  return (
    <div
      className="relative inline-block"
      style={{ width: size, height: size }}
    >
      <Avatar
        className="absolute rounded-full overflow-hidden"
        style={{
          width: avatarSize,
          height: avatarSize,
          top: (size - avatarSize) / 2,
          left: (size - avatarSize) / 2,
        }}
      >
        <AvatarFallback className="bg-[var(--color-silver-300)] text-2xl font-semibold"></AvatarFallback>
      </Avatar>

      <svg className="absolute inset-0 -rotate-90" width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
