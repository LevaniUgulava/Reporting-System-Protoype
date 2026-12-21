import type { CurrentUser } from '@/types/user'

export interface UserCardProps {
  user: CurrentUser
  isCollapsed: boolean
}
