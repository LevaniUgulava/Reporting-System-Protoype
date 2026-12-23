import { METRIC_ROWS, METRIC_SOURCE_ROWS, METRICS } from '@/pages/Builder/metricDictionary/const'
import type { MetricKey } from '@/pages/Builder/types'

/** A metric at a version. Null: the current version (draft reports). */
export const getMetric = (key: MetricKey, version: number | null) =>
  METRIC_ROWS.find((row) => row.key === key && row.version === version) ?? METRICS[key]

/** Every version of a metric, newest first. */
export const getMetricVersions = (key: MetricKey) =>
  METRIC_ROWS.filter((row) => row.key === key).toSorted((a, b) => b.version - a.version)

export const getMetricSources = (key: MetricKey, version: number) =>
  METRIC_SOURCE_ROWS.filter((row) => row.metricKey === key && row.metricVersion === version).map((row) => row.source)
