'use client';
import Link from 'next/link';
import React from 'react';
import { NavList } from './NavList';
import { UserInfo } from './UserInfo';
import { cn } from '@/shared/lib/utils';
import { getFakeUser } from '../lib/getFakeUser';

interface Props {
  className?: string;
}

export const Aside: React.FC<Props> = ({ className }) => {
  const fakeUser = getFakeUser();

  return (
    <aside className={cn('min-w-55 p-7 pt-[55px] bg-white flex flex-col', className)}>
      <Link className='flex items-center gap-3 mb-10 ' href={'/'}>
        <div className='bg-[#FF9F24] rounded-full w-8 h-8 flex items-center justify-center text-lg'>
          <span className='pb-[1px]'>C</span>
        </div>
        <h1 className='uppercase text-xl font-semibold text-black'>TestApp</h1>
      </Link>
      <NavList />
      <UserInfo className='mt-auto mb-3' userInfo={fakeUser} />
    </aside>
  );
};
