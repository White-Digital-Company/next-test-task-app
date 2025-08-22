import React from 'react';
import { NavMenuList } from '../constants/navMenuList';
import NavLink from './NavLink';
import { cn } from '@/shared/lib/utils';

interface Props {
  className?: string;
}

export const NavList: React.FC<Props> = ({ className }) => {
  return (
    <nav className={cn('', className)}>
      <ul className='flex flex-col gap-3'>
        {NavMenuList.map((item) => (
          <NavLink href={item.href} icon={item.icon} text={item.text} key={item.id} />
        ))}
      </ul>
    </nav>
  );
};
