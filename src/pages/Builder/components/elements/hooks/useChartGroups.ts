import type { ChartGroupView } from '@/pages/Builder/components/elements/hooks/types'
import { GROUP_BY_LABELS } from '@/pages/Builder/components/elements/GroupBySelect/const'
import { formatMetricValue, getGroups, toOneLine } from '@/pages/Builder/components/elements/utils'
import type { ReportElement } from '@/pages/Builder/types'

/** The groups of a chart (e.g. campaigns) with its one metric: one bar, column or stage each. They come from the data and are never saved. */
export const useChartGroups = ({ details, groupBy, platforms }: ReportElement) => {
  const detail = details.at(0)
  if (!detail || !groupBy) return { groups: [], caption: '', metricName: '' }

  const { metricKey, labelEn } = detail
  const groups: ChartGroupView[] = getGroups(groupBy, platforms, metricKey).flatMap(({ label, values }) => {
    const value = values[metricKey]
    if (typeof value !== 'number') return []
    const text = formatMetricValue(value, metricKey)
    /** Funnel stages also show their share of the previous stage. */
    const stepRate = values.step_rate === undefined ? '' : ` · ${formatMetricValue(values.step_rate, 'step_rate')}`
    return [{ label, value, valueLabel: toOneLine(`${text}${stepRate}`), texts: { value: text } }]
  })

  return { groups, metricName: labelEn, caption: `${labelEn} by ${GROUP_BY_LABELS[groupBy].toLowerCase()}` }
}
