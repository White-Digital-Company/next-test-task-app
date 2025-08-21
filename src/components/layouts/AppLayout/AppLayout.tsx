import { ReactNode } from 'react';
import { Sidebar } from '@/components/layouts/AppLayout/Sidebar';

export const AppLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex min-h-screen max-w-[1440px] bg-background text-foreground">
      <Sidebar />
      <main className="flex-1 px-8 py-10 md:ml-[220px] overflow-y-auto">{children}</main>
    </div>
  );
};
