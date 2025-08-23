import { Skeleton } from '@/shared/components/ui/skeleton';

export const DashboardSkeleton = () => {
  return (
    <div className='px-6 grid grid-flow-col auto-cols-[minmax(260px,1fr)] gap-4'>
      {Array.from({ length: 4 }).map((_, colIndex) => (
        <div key={colIndex} className='flex flex-col gap-6 mt-6'>
          <Skeleton className='h-6 w-32 mb-2 rounded-md bg-gray-300' />

          {Array.from({ length: 3 }).map((_, cardIndex) => (
            <Skeleton key={cardIndex} className='h-40 w-full rounded-lg bg-gray-300' />
          ))}
        </div>
      ))}
    </div>
  );
};
