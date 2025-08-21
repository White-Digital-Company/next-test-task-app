'use client';

import KanbanBoard from '@/components/kanban/KanbanBoard';
import { CurrentDate } from '@/components/ui';

export default function Page() {
  return (
    <div>
      <div className="mb-[27px]">
        <h1 className="font-medium text-[20px] text-accent-foreground">My Tasks</h1>
        <CurrentDate />
      </div>
      <KanbanBoard />
    </div>
  );
}
