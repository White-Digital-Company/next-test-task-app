import { PageHeader } from '@/shared/components/PageHeader';
import { Profile } from '@/shared/components/Profile';

export default function Settings() {
  return (
    <main className='flex min-h-[100vh] bg-[#F7F9FD] w-full '>
      <div className='flex-1 py-10 px-8'>
        <PageHeader title='Settings' />
      </div>
      <Profile className='w-[312px] bg-white text-black' />
    </main>
  );
}
