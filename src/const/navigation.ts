import type { NavItem } from '@/types/navigation'
import { ROUTES } from '@/const/routes'

export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', icon: 'dashboard' },
  { label: 'Businesses', icon: 'businesses' },
  { label: 'Platform connections', icon: 'connections' },
  { label: 'Metric dictionary', icon: 'dictionary' },
  { label: 'Approvals', icon: 'approvals', badge: '1' },
  { label: 'Users and roles', icon: 'users' },
  { label: 'Report builder', icon: 'chat', to: ROUTES.builder },
]
