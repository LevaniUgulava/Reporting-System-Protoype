import { METRICS } from '@/pages/Builder/metricDictionary/const'
import { getGroupSamples, getTotalValues } from '@/pages/Builder/sampleData/utils'
import type { GroupSample } from '@/pages/Builder/sampleData/types'
import type { GroupBy, MetricKey, Platform } from '@/pages/Builder/types'

/** Splits with their own order (time, funnel, report). All others are sorted by value. */
const FIXED_ORDER: GroupBy[] = ['day', 'month', 'stage', 'ad_stage', 'app_stage', 'lead_stage', 'weekday_hour', 'module', 'outcome', 'target']

/** Differences always show their sign. */
const SIGNED_METRICS: MetricKey[] = ['change', 'spend_variance', 'against_target']

const toNumber = (value?: number | string) => (typeof value === 'number' ? value : 0)

/** Whether the filtered data has this metric for this split, or a total when there is no split. */
export const hasMetric = (groupBy: GroupBy | null, metricKey: MetricKey, platforms: Platform[]) =>
  groupBy === null
    ? getTotalValues(platforms)[metricKey] !== undefined
    : getGroupSamples(groupBy, platforms).some(({ values }) => values[metricKey] !== undefined)

/** The groups of a split, from the largest to the smallest value of `sortBy`, or in their own order (e.g. months). */
export const sortGroups = (groups: GroupSample[], groupBy: GroupBy, sortBy?: MetricKey) =>
  FIXED_ORDER.includes(groupBy) || !sortBy
    ? groups
    : groups.toSorted((a, b) => toNumber(b.values[sortBy]) - toNumber(a.values[sortBy]))

export const formatMetricValue = (value: number | string | undefined, metricKey: MetricKey) => {
  if (value === undefined) return '—'
  if (typeof value === 'string') return value
  if (SIGNED_METRICS.includes(metricKey)) return `${value < 0 ? '−' : '+'}${Math.abs(value).toFixed(1)}%`
  const { format, summable } = METRICS[metricKey]
  if (format === 'percent') return `${value.toFixed(1)}%`
  /** Whole amounts stay whole (12,400 GEL); calculated ones always show 2 digits (12.40 GEL). */
  const digits = Number.isInteger(value) && (summable || format === 'number') ? 0 : 2
  const text = value.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })
  return format === 'currency' ? `${text} GEL` : text
}

/** Keeps a chart label on one line: charts break lines at normal spaces. */
export const toOneLine = (text: string) => text.replaceAll(' ', '\u00A0')

/** Short form for narrow places, e.g. "12.4K" above a column. */
export const formatShortValue = (value: number, metricKey: MetricKey) => {
  if (METRICS[metricKey].format === 'percent') return formatMetricValue(value, metricKey)
  return value.toLocaleString('en-US', { notation: 'compact', maximumFractionDigits: 1 })
}
