import React from 'react';
import { cn } from '@/shared/lib/utils';
import { Button } from './ui/button';
import { Separator } from '@/components/ui/separator';
import { getFakeUser } from '../lib/getFakeUser';
import ProfileProgress from './ProfileProgress';
import { getColor } from '../lib/getColor';

interface Props {
  className?: string;
}

export const Profile: React.FC<Props> = ({ className }) => {
  const fakeUser = getFakeUser();
  const textColor = getColor(fakeUser.percentage)
  const colorMap: Record<string, string> = {
    red: 'text-red-500',
    orange: 'text-orange-500',
    '#ecc94b': 'text-yellow-500',
    green: 'text-green-600',
  };
  
  const textClass = colorMap[textColor] ?? 'text-foreground';

  return (
    <div className={cn('flex flex-col p-6', className)}>
      <p className='text-xl capitalize font-medium mb-1'>my profile</p>
      <p className={cn('text-sm mb-9', textClass)}>{fakeUser.percentage}% completed your profile</p>

      <ProfileProgress userInfo={fakeUser} />

      <Separator className='bg-[#F5F6FA]' />
      <div className='mt-auto'>
        <Button className='w-full capitalize bg-[#D23D3D] text-xs text-bold text-white cursor-pointer hover:bg-[#e98a8a]'>
          logout
        </Button>
      </div>
    </div>
  );
};
