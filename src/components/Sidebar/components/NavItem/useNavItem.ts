import {
  NAV_ITEM_ACTIVE,
  NAV_ITEM_BASE,
  NAV_ITEM_COLLAPSED,
  NAV_ITEM_DISABLED,
  NAV_ITEM_EXPANDED,
  NAV_ITEM_IDLE,
} from '@/components/Sidebar/components/NavItem/const'
import type { NavItemProps } from '@/components/Sidebar/components/NavItem/types'
import { cn } from '@/utils/cn'

export const useNavItem = ({ item, isCollapsed }: NavItemProps) => {
  const layout = isCollapsed ? NAV_ITEM_COLLAPSED : NAV_ITEM_EXPANDED

  return {
    getLinkClassName: ({ isActive }: { isActive: boolean }) =>
      cn(NAV_ITEM_BASE, layout, isActive ? NAV_ITEM_ACTIVE : NAV_ITEM_IDLE),
    disabledClassName: cn(NAV_ITEM_BASE, layout, NAV_ITEM_DISABLED),
    /** Collapsed items show their name on hover; disabled ones also say why. */
    title: item.to ? (isCollapsed ? item.label : undefined) : `${item.label} · Coming soon`,
    ariaLabel: isCollapsed ? item.label : undefined,
  }
}
