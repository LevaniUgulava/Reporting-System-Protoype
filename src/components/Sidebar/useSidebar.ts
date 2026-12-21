import { NAV_ITEMS } from '@/const/navigation'
import { STORAGE_KEYS } from '@/const/storage'
import { CURRENT_USER } from '@/const/user'
import { useLocalStorageState } from '@/hooks/useLocalStorageState'

export const useSidebar = () => {
  const [isCollapsed, setIsCollapsed] = useLocalStorageState(STORAGE_KEYS.sidebarCollapsed, false)

  return {
    navItems: NAV_ITEMS,
    user: CURRENT_USER,
    isCollapsed,
    toggleCollapsed: () => setIsCollapsed((current) => !current),
  }
}
