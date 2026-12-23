import type { ChartGroupView } from '@/pages/Builder/components/elements/hooks/types'
import { GROUP_BY_LABELS } from '@/pages/Builder/components/elements/GroupBySelect/const'
import { formatMetricValue, formatShortValue, getGroups } from '@/pages/Builder/components/elements/utils'
import type { ReportElement } from '@/pages/Builder/types'

/** The groups of a chart (e.g. campaigns) with its one metric: one bar, column or stage each. They come from the data and are never saved. */
export const useChartGroups = ({ details, groupBy, platforms }: ReportElement) => {
  const detail = details.at(0)
  if (!detail || !groupBy) return { groups: [], caption: '' }

  const { metricKey, labelEn } = detail
  const found = getGroups(groupBy, platforms, metricKey).flatMap(({ label, values }) => {
    const value = values[metricKey]
    return typeof value !== 'number' ? [] : [{ label, value, stepRate: values.step_rate }]
  })
  const max = Math.max(...found.map((group) => Math.abs(group.value)))

  const groups: ChartGroupView[] = found.map(({ label, value, stepRate }) => ({
    label,
    value: formatMetricValue(value, metricKey),
    shortValue: formatShortValue(value, metricKey),
    stepRate: stepRate === undefined ? null : formatMetricValue(stepRate, 'step_rate'),
    size: `${Math.max(1, Math.round((Math.abs(value) / max) * 100))}%`,
  }))

  return { groups, caption: `${labelEn} by ${GROUP_BY_LABELS[groupBy].toLowerCase()}` }
}
