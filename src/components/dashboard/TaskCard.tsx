'use client';

import { Task } from '@/types';
import { Ellipsis, Clock4 } from 'lucide-react';
import { Button } from '../ui/button';
import { formatToday } from '@/lib/format';

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  const { formattedTaskDate } = formatToday();

  return (
    <div className="w-[260px] h-[216px] bg-white rounded-lg p-3 flex flex-col justify-between">
      <div className="flex items-start justify-between">
        <h4 className="font-medium text-base">{task.title}</h4>
        <Button
          aria-label="more"
          variant="ghost"
          size="icon"
          className="text-main-gray hover:opacity-80"
        >
          <Ellipsis color="#AAAAAA" />
        </Button>
      </div>

      <p className="text-[rgba(18,18,18,0.6)] text-sm line-clamp-2">{task.description}</p>

      <div className="flex items-center justify-between text-xs mb-2">
        <div className="flex items-center gap-1 text-white bg-main-green px-2 py-2 rounded-sm ">
          <Clock4 color="white" className="w-3 h-3" />
          <span>{formattedTaskDate}</span>
        </div>

        <div className="flex -space-x-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="w-8 h-8 bg-[#C4C4C4] rounded-full border border-white" />
          ))}
        </div>
      </div>
    </div>
  );
}
