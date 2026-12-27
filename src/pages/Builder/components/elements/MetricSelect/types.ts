import type { GroupBy, MetricKey, Platform } from '@/pages/Builder/types'

export interface MetricSelectProps {
  value: MetricKey | null
  /** The element's split. Metrics without data for it can't be chosen. */
  groupBy: GroupBy | null
  splitBy?: GroupBy | null
  /** The element's platforms. Metrics they don't have can't be chosen. */
  platforms: Platform[]
  /** The only metrics that can be chosen. Default: all of them. */
  allowedMetrics?: MetricKey[]
  /** False: metrics without data can be chosen too. Default: true. */
  needsData?: boolean
  onChange: (metricKey: MetricKey) => void
}
