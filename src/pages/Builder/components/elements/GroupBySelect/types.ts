import type { GroupBy } from '@/pages/Builder/types'

export interface GroupBySelectProps {
  /** Default: "Split by". */
  label?: string
  value: GroupBy | null
  /** The splits to choose from. Default: all of them. */
  options?: GroupBy[]
  /** Adds "None" as the first option. */
  onClear?: () => void
  onChange: (groupBy: GroupBy) => void
}
