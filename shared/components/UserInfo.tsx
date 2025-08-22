import React from 'react';
import { cn } from '@/shared/lib/utils';
import { UserInfoI } from '@/types/userinfo';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface Props {
  userInfo: UserInfoI;
  className?: string;
}

export const UserInfo: React.FC<Props> = ({ userInfo, className }) => {
  return (
    <div className={cn('text-black flex gap-4', className)}>
      <Avatar>
        <AvatarImage src={userInfo.avaUrl} />
        <AvatarFallback className='bg-[#C4C4C4]'></AvatarFallback>
      </Avatar>

      <div className='flex flex-col justify-between'>
        <p className='text-black text-xs'>{userInfo.userName}</p>
        <a href={`mailto:${userInfo.email}`} className='text-secondary text-[10px]'>
          {userInfo.email}
        </a>
      </div>
    </div>
  );
};
