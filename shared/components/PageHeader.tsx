import React from 'react';
import { cn } from '@/shared/lib/utils';
import { getDate } from '../lib/getDate';

interface Props {
  title: string;
  className?: string;
}

export const PageHeader: React.FC<Props> = ({ title, className }) => {
  const { dayPart, datePart } = getDate();

  return (
    <div className={cn('', className)}>
      <h2 className='text-black text-xl font-medium mb-2 capitalize'>{title}</h2>
      <p className='text-green-500 text-sm'>
        {dayPart}, <span className='text-gray-500'>{datePart}</span>
      </p>
    </div>
  );
};
