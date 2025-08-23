import { USER_INFO } from '@/shared/constants/mock-user'
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  Button,
  Separator,
} from '../../shared/components/ui'
import { ProfileProgress } from './components/profile-progress'

export const UserProfile = () => {
  return (
    <>
      <aside className="hidden w-78 lg:block">
        <Sidebar side="right" className="bg-white w-78">
          <SidebarHeader className="pt-10 font-poppins pb-6 pl-7">
            <h2 className="font-medium text-xl text-text-dark">My profile</h2>
            <p className="font-normal text-sm text-primary-green">
              75% completed your profile
            </p>
          </SidebarHeader>
          <SidebarContent>
            <div className="flex items-center justify-center flex-col mt-5">
              <ProfileProgress progress={0.75} src={USER_INFO.avatarUrl} />
              <div className="font-poppins mt-10 text-center w-full px-8">
                <p className="text-base font-medium text-text-dark">
                  {USER_INFO.name}
                </p>
                <p className="text-sm font-normal text-text-light-gray mb-2">
                  Developer at White Digital
                </p>
                <Separator />
              </div>
            </div>
          </SidebarContent>
          <SidebarFooter className="py-6 px-4">
            <Button variant="destructive">Logout</Button>
          </SidebarFooter>
        </Sidebar>
      </aside>
    </>
  )
}
