import type { IconName } from '@/types/icon'

export interface NavItem {
  label: string
  icon: IconName
  /** Route path. Items without one are shown but not navigable yet. */
  to?: string
  badge?: string
}
