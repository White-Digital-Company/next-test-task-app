import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { Task } from '@/queries/tasks/types';

export const useGetTasks = () => {
  return useQuery({
    queryKey: ['tasks'],
    queryFn: async (): Promise<Task[]> => {
      const { data } = await api.get('/tasks');
      return data;
    },
  });
};
