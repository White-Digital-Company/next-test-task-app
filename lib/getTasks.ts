import { ITask } from '@/types/task';

export async function getTasks(): Promise<ITask[]> {
  const base = process.env.NEXT_PUBLIC_BASE_URL;
  if (!base) {
    throw new Error('NEXT_PUBLIC_BASE_URL is not defined');
  }

  const res = await fetch(`${base}/task2s`, { cache: 'no-store' });

  if (!res.ok) {
    let details = '';
    try {
      const data = await res.json();
      details = data?.message ? ` – ${data.message}` : '';
    } catch (_) {
    }
    throw new Error(`Failed to fetch tasks (${res.status} ${res.statusText})${details}`);
  }

  return res.json();
}
