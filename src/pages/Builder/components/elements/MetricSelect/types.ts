import type { GroupBy, MetricKey, Platform } from '@/pages/Builder/types'

export interface MetricSelectProps {
  value: MetricKey | null
  /** The element's split. Metrics without data for it can't be chosen. */
  groupBy: GroupBy | null
  /** The element's platforms. Metrics they don't have can't be chosen. */
  platforms: Platform[]
  onChange: (metricKey: MetricKey) => void
}
