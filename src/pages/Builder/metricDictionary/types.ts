import type { MetricKey } from '@/pages/Builder/types'

export type MetricType = 'verified' | 'directional'
export type MetricFormat = 'number' | 'currency' | 'percent'
export type GoodDirection = 'higher' | 'lower' | 'neither'
export type MetricFamily =
  | 'delivery'
  | 'attention'
  | 'traffic'
  | 'result'
  | 'ecommerce'
  | 'lead_gen'
  | 'app'
  | 'organic'
  | 'business'
export type DataSource = 'meta' | 'google_ads' | 'dv360' | 'sa360' | 'ga4' | 'client_file' | 'crm'

/** A row of the `metrics` table: one row per version. Same columns as in Notion (Epic 5: Metric dictionary). */
export interface MetricRow {
  /** Never changes. */
  key: MetricKey
  version: number
  /** True for one version per key. */
  isCurrent: boolean
  nameEn: string
  nameKa: string
  description: string
  formula: string
  /** How the platform credits results. Null when it doesn't apply. */
  attribution: string | null
  type: MetricType
  /** Can it be added across days, campaigns or accounts? */
  summable: boolean
  format: MetricFormat
  goodDirection: GoodDirection
  family: MetricFamily
  changedBy: string
  changedAt: string
}

/** A row of the `metric_sources` table: one platform or file a metric version reads. */
export interface MetricSourceRow {
  metricKey: MetricKey
  metricVersion: number
  source: DataSource
}
