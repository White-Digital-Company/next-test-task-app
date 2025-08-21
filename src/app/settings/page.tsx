import { Profile } from '@/shared/components/Profile';

export default function Settings() {
  return (
    <div className='flex w-full h-[100vh]'>
      <div className='flex-1'>
        <h1>Settings page</h1>
      </div>
      <Profile className='w-[312px] bg-white text-black' />
    </div>
  );
}
