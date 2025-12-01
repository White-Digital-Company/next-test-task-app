import { TaskBoard } from "@/components/task-board"

export default function DashboardPage() {
  return (
      <main className="flex-1 p-4 md:p-8  bg-primary-foreground">
        <TaskBoard />
      </main>
  )
}
