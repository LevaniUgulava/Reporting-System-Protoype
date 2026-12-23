import { METRICS } from '@/pages/Builder/metricDictionary/const'
import type { MetricKey } from '@/pages/Builder/types'

/** Checks that a value from a form field is a known metric. */
export const isMetricKey = (value: string): value is MetricKey => value in METRICS
