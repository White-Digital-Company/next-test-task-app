import { FC } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/components/ui'

interface Props {
  progress: number
  src: string
  alt?: string
}

export const ProfileProgress: FC<Props> = ({ progress, src, alt }) => {
  const radius = 45
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - progress)

  return (
    <div className="relative flex items-center justify-center text-primary-green">
      <svg className="absolute h-28 w-28 -rotate-90" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r={radius}
          strokeWidth="3"
          stroke="currentColor"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-300"
        />
      </svg>

      <Avatar className="h-20 w-20 rounded-full">
        <AvatarImage src={src} alt={alt} className="object-cover" />
        <AvatarFallback className="bg-bg-gray rounded-full" />
      </Avatar>
    </div>
  )
}
