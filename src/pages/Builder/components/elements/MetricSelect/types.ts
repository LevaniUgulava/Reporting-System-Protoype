import type { GroupBy, MetricKey } from '@/pages/Builder/types'

export interface MetricSelectProps {
  value: MetricKey | null
  /** The element's split. Metrics without data for it can't be chosen. */
  groupBy: GroupBy | null
  onChange: (metricKey: MetricKey) => void
}
