'use client';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from '@/shared/components/ui/sidebar';
import { NavList } from './NavList';
import Link from 'next/link';
import { UserInfo } from './UserInfo';
import { fakeUsers } from '../constants/fakeUsers';

export function AppSidebar() {
  return (
    <Sidebar className='w-[220px] bg-white '>
      <SidebarHeader className='p-7 pt-[55px]'>
        <Link className='flex items-center gap-3 ' href={'/'}>
          <div className='bg-[#FF9F24] rounded-full w-8 h-8 flex items-center justify-center text-lg'>
            <span className='pb-[1px]'>C</span>
          </div>
          <h1 className='uppercase text-xl font-semibold text-black'>TestApp</h1>
        </Link>
      </SidebarHeader>

      <SidebarContent className='px-7 flex-1'>
        <SidebarGroup className='p-0'>
          <NavList />
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className='px-7 py-0 mb-9'>
        <UserInfo userInfo={fakeUsers[0]} />
      </SidebarFooter>
    </Sidebar>
  );
}
