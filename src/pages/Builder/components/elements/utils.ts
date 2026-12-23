import { GROUP_SAMPLES, METRICS } from '@/pages/Builder/sampleData/const'
import type { GroupBy, MetricKey } from '@/pages/Builder/types'

/** Splits with their own order (time, funnel, report). All others are sorted by value. */
const FIXED_ORDER: GroupBy[] = ['month', 'stage', 'module']

const toNumber = (value?: number | string) => (typeof value === 'number' ? value : 0)

/** Whether the data has this metric for this split, or a total when there is no split. */
export const hasMetric = (groupBy: GroupBy | null, metricKey: MetricKey) =>
  groupBy === null
    ? METRICS[metricKey].value !== ''
    : GROUP_SAMPLES[groupBy].some(({ values }) => values[metricKey] !== undefined)

/** The groups of a split, from the largest to the smallest value of `sortBy`, or in their own order (e.g. months). */
export const getGroups = (groupBy: GroupBy, sortBy?: MetricKey) => {
  const groups = GROUP_SAMPLES[groupBy]
  return FIXED_ORDER.includes(groupBy) || !sortBy
    ? groups
    : groups.toSorted((a, b) => toNumber(b.values[sortBy]) - toNumber(a.values[sortBy]))
}

export const formatMetricValue = (value: number | string | undefined, metricKey: MetricKey) => {
  if (value === undefined) return '—'
  if (typeof value === 'string') return value
  const { format } = METRICS[metricKey]
  if (format === 'percent') return `${value.toFixed(1)}%`
  if (format === 'change') return `${value < 0 ? '−' : '+'}${Math.abs(value).toFixed(1)}%`
  const digits = format !== 'ratio' && Number.isInteger(value) ? 0 : 2
  const text = value.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })
  return format === 'currency' ? `${text} GEL` : text
}
