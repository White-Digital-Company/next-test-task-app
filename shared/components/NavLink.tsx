'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/shared/lib/utils';

export interface NavLinkInterface {
  href: string;
  text: string;
  icon: LucideIcon;
}

export default function NavLink({ href, text, icon: Icon }: NavLinkInterface) {
  const path = usePathname();
  const isActive = path.startsWith(href);

  return (
    <li>
      <Link
        href={href}
        className={cn(
          'text-[14px] flex gap-3 hover:text-[#64C882] transition-colors duration-300',
          isActive ? 'text-[#64C882] hover:text-[#519665]' : 'text-secondary'
        )}
      >
        <Icon className='w-5 h-5' />
        {text}
      </Link>
    </li>
  );
}
