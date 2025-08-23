export type StatusType = 'to-do' | 'in-progress' | 'review' | 'completed'

export type Task = {
  id: string
  title: string
  description: string
  createdAt: string
  status: StatusType
}
