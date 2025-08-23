import React from 'react';
// import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/components/ui/avatar';
import { getColor } from '../lib/getColor';
import { IUserInfo } from '@/types/userinfo';

interface ProfileProgressProps {
  userInfo: IUserInfo;
}

const ProfileProgress: React.FC<ProfileProgressProps> = ({ userInfo }) => {
  const radius = 50;
  const strokeWidth = 4;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (userInfo.percentage / 100) * circumference;

  return (
    <div className='flex flex-col items-center justify-center p-6 '>
      <div className='relative flex items-center justify-center'>
        <svg width={120} height={120} className='-rotate-90'>
          <circle
            cx='60'
            cy='60'
            r={radius}
            stroke=''
            strokeWidth={strokeWidth}
            fill='transparent'
          />
          <circle
            cx='60'
            cy='60'
            r={radius}
            stroke={getColor(userInfo.percentage)}
            strokeWidth={strokeWidth}
            fill='transparent'
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap='round'
            className='transition-all duration-500 ease-in-out'
          />
        </svg>

        <Avatar className='absolute w-20 h-20 rounded-full bg-gray-300 flex items-center justify-center'>
          <AvatarImage src={userInfo.avaUrl} />
          <AvatarFallback className='bg-[#C4C4C4]'></AvatarFallback>
        </Avatar>
      </div>
      <p className='text-primary'>{userInfo.userName}</p>
      <span className='text-secondary text-sm'>Developer at White Digital</span>
    </div>
  );
};

export default ProfileProgress;
