import { DashboardIcon } from '@/components/icons/dashboard-icon'
import { SettingsIcon } from '@/components/icons/settings-icon'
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
