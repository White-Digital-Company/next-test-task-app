import { ChangeForm } from '@/shared/components/ChangeForm';
import { PageHeader } from '@/shared/components/PageHeader';
import { Profile } from '@/shared/components/Profile';
import { getFakeUser } from '@/shared/lib/getFakeUser';

export default function Settings() {
  const fakeUser = getFakeUser();

  return (
    <main className='flex min-h-[100vh] bg-[#F7F9FD] w-full '>
      <div className='flex-1 py-10 px-8'>
        <PageHeader title='Settings' />
        <ChangeForm userInfo={fakeUser }/>
      </div>
      <Profile className='w-[312px] bg-white text-black' userInfo={fakeUser } />
    </main>
  );
}
