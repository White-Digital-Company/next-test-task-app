'use client';
import { Dashboard } from '@/shared/components/Dashboard';
import { PageHeader } from '@/shared/components/PageHeader';

export default function DashboardPage() {
  return (
    <main className='flex-1 flex flex-col bg-[#F7F9FD] overflow-hidden'>
      <PageHeader title='My tasks' className='px-6 pt-10' />
      <div className='flex-1'>
        <div className='flex-1 min-h-0 overflow-x-auto scrollbar pb-4'>
          <Dashboard />
        </div>
      </div>
    </main>
  );
}
