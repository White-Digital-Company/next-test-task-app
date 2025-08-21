'use client';

import { Avatar, AvatarFallback } from '@/components/ui';

export function ProgressAvatar({ percent = 75 }: { percent: number }) {
  const radius = 36;
  const stroke = 3;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="relative w-[110px] h-[110px]">
      <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r={radius} stroke="white" strokeWidth={stroke} fill="none" />
        <circle
          cx="40"
          cy="40"
          r={radius}
          stroke="#22c55e"
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 40 40)"
        />
      </svg>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <Avatar className="w-[80px] h-[80px]">
          <AvatarFallback className="bg-[#C4C4C4]" />
        </Avatar>
      </div>
    </div>
  );
}
