import { redirect } from 'next/navigation';
import { appRoutes } from '@/constants';

export default function Page() {
  redirect(appRoutes.DASHBOARD);
}
