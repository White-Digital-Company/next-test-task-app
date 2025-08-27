'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import SettingsIcon from '../icons/SettingsIcon';
import DashboardIcon from '../icons/DashboardIcon';
import { SidebarHeader } from './SidebarHeader';
import { SidebarFooter } from './SidebarFooter';

const navigation = [
  { name: 'Dashboard', href: '/', icon: DashboardIcon },
  { name: 'Settings', href: '/settings', icon: SettingsIcon },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 h-screen w-55 bg-white hidden lg:flex flex-col">
      <SidebarHeader />

      <nav className="px-4 py-6 flex-1">
        <ul className="space-y-2">
          {navigation.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-normal transition-colors',
                  pathname === item.href ? 'text-main-green' : 'text-main-gray'
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <SidebarFooter />
    </aside>
  );
}
