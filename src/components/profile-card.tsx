"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { useGetTasks } from "@/lib/api/use-get-tasks"
import { Skeleton } from "@/components/ui/skeleton"
import { CircularProgress } from "./circular-progress"

export function ProfileCard() {
  const { data: tasks, isLoading: tasksLoading } = useGetTasks()

  if (tasksLoading) {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-4 w-48" />
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <Skeleton className="w-32 h-32 rounded-full mb-4" />
            <Skeleton className="h-6 w-24 mb-2" />
            <Skeleton className="h-4 w-40" />
          </CardContent>
        </Card>
        <Skeleton className="h-12 w-full" />
      </div>
    )
  }

  const completedTasks = tasks?.filter((task) => task.status === "completed").length || 0
  const totalTasks = tasks?.length || 1
  const percentage = Math.round((completedTasks / totalTasks) * 100)

  return (
    <div className="flex flex-col h-full space-y-6 p-7">
      <div className="flex-1">
        <div className="mb-6">
          <h3 className="text-xl font-medium mb-2">My Profile</h3>
          <p className="text-sm text-primary">{percentage}% completed your profile</p>
        </div>
        <div className="flex flex-col lg:items-center pt-6">
          <div className="relative mb-6">
            <CircularProgress
              size={100}
              strokeWidth={3}
              imagePadding={8}
              progress={percentage}
              imageSrc="/user-logo.png"
            />
          </div>
          <h3 className="font-medium mb-1">User R.</h3>
          <p className="text-sm text-secondary">Developer at White Digital</p>
        </div>
      </div>

      <Button className="w-full cursor-pointer bg-secondary-foreground hover:bg-secondary-foreground/90 text-white h-8.5 rounded-sm">
        Logout
      </Button>
    </div>
  )
}
