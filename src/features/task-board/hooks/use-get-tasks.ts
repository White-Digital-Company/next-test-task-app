'use client'
import { getTasks } from '@/shared/services/get-tasks'
import { Task } from '@/shared/types/tasks'
import { useQuery } from '@tanstack/react-query'

export const useGetTasks = () => {
  return useQuery<Task[], Error>({
    queryKey: ['tasks'],
    queryFn: getTasks,
    staleTime: 1000 * 60 * 2,
  })
}
