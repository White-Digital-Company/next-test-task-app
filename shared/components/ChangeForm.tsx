'use client';

import React, { useState } from 'react';
import { cn } from '@/shared/lib/utils';
import { Label } from '@/shared/components/ui/label';
import { Input } from '@/shared/components/ui/input';
import { Button } from './ui/button';
import { IUserInfo } from '@/types/userinfo';

interface Props {
  userInfo: IUserInfo;
  className?: string;
}

export const ChangeForm: React.FC<Props> = ({ userInfo, className }) => {
  const [password, setPassword] = useState('');
  const [isTouched, setIsTouched] = useState(false);

  const isPasswordValid = password.length >= 4 && password.length <= 12;

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsTouched(true);

    if (!isPasswordValid) return;

    //SEND FORM DATA LOGIC
    console.log('Save data:', { ...userInfo, password });
  };

  return (
    <form onSubmit={handleSubmit} className={cn('mt-6', className)}>
      <Label htmlFor='userName' className='text-[12px] text-[#666666] mb-2 capitalize'>
        name
      </Label>
      <Input
        id='userName'
        className='h-14 mb-4 p-4'
        placeholder='User name'
        value={userInfo.userName}
        readOnly
      />

      <Label htmlFor='userEmail' className='text-[12px] text-[#666666] mb-2 capitalize'>
        password
      </Label>
      <Input
        id='userEmail'
        type='password'
        className='h-14 mb-1 p-4'
        placeholder='Enter password'
        value={password}
        onChange={handlePasswordChange}
        onBlur={() => setIsTouched(true)}
      />
      <p
        className={cn(
          'text-[12px] mt-1',
          isPasswordValid || !isTouched ? 'text-secondary' : 'text-red-500'
        )}
      >
        Your password is between 4 and 12 characters
      </p>

      <div className='mt-3 flex justify-end'>
        <Button
          type='submit'
          className={cn(
            'capitalize bg-[#64C882] w-68 cursor-pointer',
            'hover:bg-[#64c882bd]',
            !isPasswordValid && 'opacity-50 cursor-not-allowed'
          )}
          disabled={!isPasswordValid}
        >
          save
        </Button>
      </div>
    </form>
  );
};
