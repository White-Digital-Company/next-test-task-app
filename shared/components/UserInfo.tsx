import React from 'react';
import { cn } from '../lib/utils';
import { UserInfoI } from '@/types/userinfo';

interface Props {
  userInfo: UserInfoI;
  className?: string;
}

export const UserInfo: React.FC<Props> = ({ userInfo, className }) => {
  return (
    <div className={cn('text-black flex gap-4', className)}>
      <div className='rounded-full w-8 h-8 bg-gray-400'>
        {userInfo.avaUrl && <img src={userInfo.avaUrl} alt={`User ${userInfo.userName} avatar`} />}
      </div>
      <div className='flex flex-col justify-between'>
        <p className='text-black text-xs'>{userInfo.userName}</p>
        <a href={`mailto:${userInfo.email}`} className='text-gray-300 text-[10px]'>
          {userInfo.email}
        </a>
      </div>
    </div>
  );
};
