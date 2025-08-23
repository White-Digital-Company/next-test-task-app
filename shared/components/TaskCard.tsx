import React from 'react';
import { cn } from '@/shared/lib/utils';
import { Clock4, Ellipsis } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { formateDate } from '../lib/formateDate';
import { ITask, TaskStatus } from '@/types/task';

interface Props {
  task: ITask;
  className?: string;
}

export const TaskCard: React.FC<Props> = ({ task, className }) => {
  const date = formateDate(task.createdAt);

  return (
    <div
      className={cn(
        'bg-white rounded-lg max-w-65 min-h-54 p-4 flex flex-col hover:scale-110 transition-transform duration-400 ease-in-out hover:shadow-xs',
        className
      )}
    >
      <div className='flex justify-between mb-6 items-center gap-2'>
        <p className='text-[#000000]'>{task.title}</p>
        <Button className='h-6 w-6 p-0 cursor-pointer' variant='ghost'>
          <Ellipsis className='text-secondary h-6 w-6' />
        </Button>
      </div>
      <p className='text-[#12121299] text-sm leading-6'>{task.description}</p>
      <div className='flex justify-between mt-auto items-center'>
        <Button
          className={cn(
            'min-w-21 h-7 bg-[#64C882] hover:bg-[#519665] pointer rounded-sm cursor-pointer',
            task.status === TaskStatus.Completed && 'bg-[#F5F6F8] hover:bg-[#F5F6F8] text-[#DDDDDD]'
          )}
          
        >
          <Clock4 className='w-4 h-4' />
          <span className='text-[12px] pb-[1px]'>{date}</span>
        </Button>

        <div className='flex'>
          <Avatar className='ml-[-2px] border border-white hover:scale-140 transition-transform duration-200 ease-in-out'>
            <AvatarImage />
            <AvatarFallback className='bg-[#C4C4C4]'></AvatarFallback>
          </Avatar>
          <Avatar className='ml-[-11px] border border-white hover:scale-140 transition-transform duration-200 ease-in-out'>
            <AvatarImage />
            <AvatarFallback className='bg-[#C4C4C4]'></AvatarFallback>
          </Avatar>
          <Avatar className='ml-[-11px] border border-white hover:scale-140 transition-transform duration-200 ease-in-out'>
            <AvatarImage />
            <AvatarFallback className='bg-[#C4C4C4]'></AvatarFallback>
          </Avatar>
        </div>
      </div>
    </div>
  );
};
