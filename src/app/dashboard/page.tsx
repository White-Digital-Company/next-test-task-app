import { TaskBoard } from '@/features/task-board'
import { getTasks } from '@/shared/services/get-tasks'
import {
  QueryClient,
  dehydrate,
  HydrationBoundary,
} from '@tanstack/react-query'

export default async function DashboardPage() {
  const queryClient = new QueryClient()

  await queryClient.prefetchQuery({
    queryKey: ['tasks'],
    queryFn: getTasks,
  })

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <TaskBoard />
    </HydrationBoundary>
  )
}
