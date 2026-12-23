import type { MetricKey } from '@/pages/Builder/types'

export interface MetricInfoProps {
  metricKey: MetricKey
  /** The version the report uses. Null: the current one. */
  metricVersion: number | null
}
