'use client';

import CircularProgress from '../ui/CirkularAvatarProgress';
import { Button } from '../ui/button';

export function SettingsProfile() {
  const containerClass =
    'border-border-soft fixed inset-y-0 right-0 z-40 hidden h-screen w-[340px] bg-white lg:flex flex-col';
  const innerClass = 'w-full overflow-y-auto p-6 flex-1 flex flex-col';
  const headerClass = 'pt-4 text-left';
  const avatarWrapperClass = 'flex flex-col items-center gap-3 pt-12';
  const nameClass = 'font-medium mt-2 text-main-black';
  const roleClass = 'text-sm text-main-gray mt-0';
  const dividerClass = 'w-[90%] h-[1px] bg-[#F5F6FA] mt-2';

  return (
    <div className={containerClass}>
      <div className={innerClass}>
        <div className={headerClass}>
          <h2 className="text-xl font-medium text-main-black leading-7">My Profile</h2>
          <p className="text-sm font-normal text-main-green pt-2">75% completed your profile</p>
        </div>

        <div className={avatarWrapperClass}>
          <CircularProgress value={75} size={100} strokeWidth={3} className="text-main-green">
            <div className="w-[80px] h-[80px] rounded-full bg-[#C4C4C4]" />
          </CircularProgress>

          <p className={nameClass}>User R.</p>
          <p className={roleClass}>Developer at White Digital</p>
          <div className={dividerClass} />
        </div>

        <Button
          type="button"
          className="mt-auto w-full bg-[#D23D3D] font-bold text-xs text-white py-2 rounded-md 
             hover:bg-[#b83232] active:scale-95 transition"
        >
          Logout
        </Button>
      </div>
    </div>
  );
}
