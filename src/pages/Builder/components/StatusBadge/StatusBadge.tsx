import { Badge } from '@/components/Badge/Badge'
import type { StatusBadgeProps } from '@/pages/Builder/components/StatusBadge/types'

export const StatusBadge = ({ isPublished }: StatusBadgeProps) => (
  <Badge variant={isPublished ? 'dark' : 'outline'} dot={isPublished}>
    {isPublished ? 'Published' : 'Draft'}
  </Badge>
)
