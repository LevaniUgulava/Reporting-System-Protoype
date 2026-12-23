import type { BarView } from '@/pages/Builder/components/elements/BarChartElement/types'
import { GROUP_BY_LABELS } from '@/pages/Builder/components/elements/GroupBySelect/const'
import { formatMetricValue, getGroups } from '@/pages/Builder/components/elements/utils'
import type { ReportElement } from '@/pages/Builder/types'

/** One bar per group (e.g. per campaign), showing the chart's metric. The bars come from the data and are never saved. */
export const useBars = ({ details, groupBy, platforms }: ReportElement) => {
  const detail = details.at(0)
  if (!detail || !groupBy) return { bars: [], caption: '' }

  const { metricKey, labelEn } = detail
  const groups = getGroups(groupBy, platforms, metricKey).flatMap(({ label, values }) => {
    const value = values[metricKey]
    return typeof value !== 'number' ? [] : [{ label, value }]
  })
  const max = Math.max(...groups.map((group) => Math.abs(group.value)))

  const bars: BarView[] = groups.map(({ label, value }) => ({
    label,
    value: formatMetricValue(value, metricKey),
    width: `${Math.max(1, Math.round((Math.abs(value) / max) * 100))}%`,
  }))

  return { bars, caption: `${labelEn} by ${GROUP_BY_LABELS[groupBy].toLowerCase()}` }
}
