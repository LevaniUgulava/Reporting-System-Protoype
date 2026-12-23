import type { GroupBy } from '@/pages/Builder/types'

export interface GroupBySelectProps {
  value: GroupBy | null
  onChange: (groupBy: GroupBy) => void
}
