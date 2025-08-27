'use client';

import { TaskBoard } from '@/components/dashboard/TaskBoard';
import { formatToday } from '@/lib/format';

export default function Dashboard() {
  const { dayOfWeek, formattedDate } = formatToday();

  return (
    <div className="flex flex-col h-full">
      <header className="px-7 py-4 pt-10">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-medium text-main-black leading-7">My Tasks</h1>
          <p className="text-sm font-normal">
            <span className="text-main-green">{dayOfWeek},</span>{' '}
            <span className="text-main-gray">{formattedDate}</span>
          </p>
        </div>
      </header>

      <main className="flex-1 p-6">
        <TaskBoard />
      </main>
    </div>
  );
}
