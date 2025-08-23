'use client';
import { Dashboard } from '@/shared/components/Dashboard';
import { PageHeader } from '@/shared/components/PageHeader';

export default function DashboardPage() {
  return (
    <main className='min-h-[90vh] flex-1 flex flex-col bg-[#F7F9FD] py-10'>
      <PageHeader title='My tasks' className='px-6' />
      <div className='flex-1'>
        {/* <div className='flex-1 min-h-0 overflow-x-auto scrollbar'> */}
        <Dashboard />
      </div>
    </main>
  );
}
