import type { MetricKey } from '@/pages/Builder/types'

/** A metric from the dictionary, with its sample value. */
export interface Metric {
  en: string
  ka: string
  value: string
  change: string
  formula: string
  direction: string
  format: MetricFormat
}

export type MetricFormat = 'number' | 'currency' | 'ratio' | 'percent' | 'change'

/** One group (e.g. one campaign) with its values. A metric the data doesn't have for this split is missing. */
export interface GroupSample {
  label: string
  /** Text only when the unit differs per group (e.g. "1,000 orders"). */
  values: Partial<Record<MetricKey, number | string>>
}

export interface MetricOption {
  id: string
  label: string
  disabled?: boolean
}
