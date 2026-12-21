import { Avatar } from '@/components/Avatar/Avatar'
import { Badge } from '@/components/Badge/Badge'
import { Button } from '@/components/Button/Button'
import type { UserCardProps } from '@/components/Sidebar/components/UserCard/types'

export const UserCard = ({ user, isCollapsed }: UserCardProps) =>
  isCollapsed ? (
    <div className="flex justify-center border-t border-border pt-4" title={`${user.name} · ${user.role}`}>
      <Avatar name={user.name} />
    </div>
  ) : (
    <div className="flex flex-col gap-3.5 border-t border-border px-2 pt-4">
      <div className="flex items-center gap-3">
        <Avatar name={user.name} />
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="text-sm font-bold">{user.name}</span>
          <span className="text-[13px] break-all text-gray-600">{user.email}</span>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Badge variant="dark">{user.role}</Badge>
        <Button variant="secondary" size="sm">
          Log out
        </Button>
      </div>
    </div>
  )
