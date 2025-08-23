import { ITask } from '@/types/task';

export async function getTasks(): Promise<ITask[]> {
  const res = await fetch(process.env.NEXT_PUBLIC_BASE_URL + '/tasks');

  return res.json();
}
