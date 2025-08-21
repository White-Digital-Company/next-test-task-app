'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { DashboardIcon, SettingsIcon } from '@/components/icons';
import { appRoutes } from '@/constants';

const navItems = [
  {
    label: 'Dashboard',
    href: appRoutes.DASHBOARD,
    icon: DashboardIcon,
  },
  {
    label: 'Setting',
    href: appRoutes.SETTING,
    icon: SettingsIcon,
  },
];

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-[220px] bg-sidebar pb-[37px] pt-[55px] pl-[28px] flex flex-col gap-10 max-md:hidden z-40">
      <div className={'w-[129px] h-8 flex items-center gap-3 '}>
        <div
          className={
            'flex items-center justify-center min-w-[32px] min-h-[32px]  bg-[#FF9F24] rounded-full text-white'
          }
        >
          С
        </div>
        <h1 className={'text-[20px] font-semibold'}>TESTAPP</h1>
      </div>

      <nav className="flex flex-col gap-4 flex-1 ">
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive = pathname === href;

          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 text-base transition-colors hover:text-primary',
                isActive ? 'text-primary ' : 'text-muted-foreground'
              )}
            >
              <Icon />
              <span>{label}</span>
            </Link>
          );
        })}

        <div className={'w-[129px]  flex items-center gap-3 mt-auto '}>
          <div
            className={
              'flex items-center justify-center min-w-[32px] min-h-[32px]  bg-[#C4C4C4] rounded-full text-white'
            }
          >
            С
          </div>
          <div className={'flex flex-col gap-1 '}>
            <p className={'text-[12px] font-semibold'}>User R.</p>
            <span className={'text-muted-foreground text-[10px] whitespace-nowrap'}>
              test-mail@email.com
            </span>
          </div>
        </div>
      </nav>
    </aside>
  );
};
