import type { GroupBy } from '@/pages/Builder/types'

export interface GroupBySelectProps {
  value: GroupBy | null
  /** The splits to choose from. Default: all of them. */
  options?: GroupBy[]
  onChange: (groupBy: GroupBy) => void
}
