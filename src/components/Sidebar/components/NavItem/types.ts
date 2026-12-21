import type { NavItem } from '@/types/navigation'

export interface NavItemProps {
  item: NavItem
  /** Icon-only mode: the label moves into the tooltip and accessible name. */
  isCollapsed: boolean
}
