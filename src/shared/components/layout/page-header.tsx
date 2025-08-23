'use client'
import { ROUTES } from '@/shared/constants/routes'
import { formatToday } from '@/shared/utils/date'
import { usePathname } from 'next/navigation'

export const PageHeader = () => {
  const pathname = usePathname()

  const title = pathname.startsWith(ROUTES.SETTINGS)
    ? 'Settings'
    : pathname.startsWith(ROUTES.DASHBOARD)
      ? 'My Tasks'
      : null
  if (!title) return null
  const { weekday, restOfDate } = formatToday()

  return (
    <header className="flex flex-col pt-5 pl-3 md:pt-10">
      <h1 className="text-xl font-medium font-poppins text-text-dark">
        {title}
      </h1>
      <span className="mt-1 text-sm font-poppins font-normal">
        <span className="text-primary-green">{weekday}, </span>
        <span className="text-text-light-gray">{restOfDate}</span>
      </span>
    </header>
  )
}
