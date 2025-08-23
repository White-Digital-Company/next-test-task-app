'use client'
import {
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarFooter,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  Sidebar,
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '../ui'
import { usePathname } from 'next/navigation'
import { cn } from '@/shared/lib/utils'
import Link from 'next/link'
import { Logo } from '..'
import { USER_INFO } from '@/shared/constants/mock-user'
import { NAV_ITEMS } from '@/shared/constants/nav-items'

export const AppSidebar = () => {
  const pathname = usePathname()

  return (
    <Sidebar className="bg-white w-55">
      <SidebarHeader className="pt-14 pl-7 pb-6">
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup className="pl-6">
          <SidebarGroupContent>
            <SidebarMenu>
              {NAV_ITEMS.map(item => {
                const isActive = pathname.startsWith(item.url)

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      className="hover:text-primary-green"
                    >
                      <Link
                        href={item.url}
                        className={cn(
                          'flex items-center gap-2 font-poppins font-normal text-xs transition-colors rounded-md px-2 py-1',
                          isActive
                            ? 'text-primary-green'
                            : 'text-text-light-gray hover:text-primary-green',
                        )}
                      >
                        <item.icon className={'w-6 h-6'} />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="pl-7 pb-9">
        <div className="flex gap-2">
          <Avatar className="bg-bg-gray w-8 h-8">
            <AvatarImage src={USER_INFO.avatarUrl} alt="avatar" />
            <AvatarFallback className="bg-bg-gray w-8 h-8" />
          </Avatar>
          <div className="">
            <p className="font-poppins font-medium text-xs text-text-dark">
              {USER_INFO.name}
            </p>
            <p className="font-poppins font-normal text-[10px] text-text-light-gray">
              {USER_INFO.email}
            </p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
