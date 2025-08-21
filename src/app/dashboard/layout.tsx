import { ReactNode } from 'react';
import { AppLayout } from '@/components/layouts/AppLayout';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dashboard | MyTask',
  description: 'Manage your tasks.',
};

export default function Layout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <AppLayout>{children}</AppLayout>;
}
