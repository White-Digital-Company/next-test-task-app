'use client';
import { Button } from '@/components/ui';
import { ProfileForm, ProgressAvatar } from '@/components/profile';
import { CurrentDate } from '@/components/shared';

export default function Page() {
  return (
    <div className="flex flex-col h-full lg:mr-[320px] gap-8">
      <div className="flex-1">
        <div className="mb-[27px]">
          <h1 className="font-medium text-xl text-accent-foreground">Settings</h1>
          <CurrentDate />
        </div>

        <ProfileForm />
      </div>

      <div
        className="absolute right-0 top-0 h-full p-6 flex flex-col justify-between w-[320px] bg-sidebar pb-[26px] pt-10 pl-6 max-lg:hidden">
        <div className="w-full">
          <h2 className="text-xl font-medium mb-1">My Profile</h2>
          <p className="text-sm text-primary mb-4">75% completed your profile</p>

          <div className="flex justify-center mb-4">
            <ProgressAvatar percent={75} />
          </div>

          <div className="text-center space-y-[10px] border-b border-[#F5F6FA] pb-[11px]">
            <p className="font-medium">User R.</p>
            <p className="text-sm text-muted-foreground">Developer at White Digital</p>
          </div>
        </div>

        <Button variant="destructive" className="w-full mt-8">
          Logout
        </Button>
      </div>
    </div>
  );
}
