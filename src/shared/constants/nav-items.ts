import { DashboardIcon } from '@/shared/components/icons/dashboard-icon'
import { SettingsIcon } from '@/shared/components/icons/settings-icon'
import { ROUTES } from './routes'

export const NAV_ITEMS = [
  {
    title: 'Dashboard',
    url: ROUTES.DASHBOARD,
    icon: DashboardIcon,
  },
  {
    title: 'Settings',
    url: ROUTES.SETTINGS,
    icon: SettingsIcon,
  },
]
