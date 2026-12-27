import type { ChartConfig } from '@/components/ui/chart'
import { GROUP_BY_LABELS } from '@/pages/Builder/components/elements/GroupBySelect/const'
import { CHART_COLORS } from '@/pages/Builder/components/elements/hooks/const'
import { useChartSettings } from '@/pages/Builder/components/elements/hooks/useChartSettings'
import { ADS_AND_TOTAL, COMPARISON_SPLITS, MONEY_METRICS } from '@/pages/Builder/components/elements/SideBySideBarsElement/const'
import type { ComparisonRow, ComparisonSeries } from '@/pages/Builder/components/elements/SideBySideBarsElement/types'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { formatMetricValue, toOneLine } from '@/pages/Builder/components/elements/utils'
import { BUSINESS_TOTALS } from '@/pages/Builder/sampleData/const'
import { isMetricKey } from '@/pages/Builder/utils'

/** The outcomes the client's own data has. */
const OUTCOMES = Object.keys(BUSINESS_TOTALS).filter(isMetricKey)

/** Lengths are percent of the business total, because the outcomes have different units. */
const getOutcomeRows = ({ element, data }: ElementProps): ComparisonRow[] =>
  element.details.flatMap(({ metricKey, labelEn }) => {
    const ads = data.totals[metricKey]
    const total = data.businessTotals[metricKey]
    if (typeof ads !== 'number' || !total) return []
    const texts = { ads: toOneLine(formatMetricValue(ads, metricKey)), total: toOneLine(formatMetricValue(total, metricKey)) }
    return [{ label: labelEn, ads: (ads / total) * 100, total: 100, texts }]
  })

/** One row per group, with the real values: all bars share one scale. */
const getGroupRows = ({ element, data }: ElementProps): ComparisonRow[] =>
  data.groups.flatMap(({ label, values }) => {
    const bars = element.details.flatMap(({ metricKey }, index) => {
      const value = values[metricKey]
      return typeof value === 'number' ? [{ key: `metric${index}`, value, text: toOneLine(formatMetricValue(value, metricKey)) }] : []
    })
    if (bars.length === 0) return []
    return [
      {
        label,
        texts: Object.fromEntries(bars.map(({ key, text }) => [key, text])),
        ...Object.fromEntries(bars.map(({ key, value }) => [key, value])),
      },
    ]
  })

/** Without a split: our ads next to the business total. With a split: the metrics next to each other in every group, e.g. planned and actual. */
export const useSideBySideBarsElement = (props: ElementProps) => {
  const { details, groupBy } = props.element

  const series: ComparisonSeries[] = groupBy
    ? details.map(({ labelEn }, index) => ({ key: `metric${index}`, name: labelEn, color: CHART_COLORS[index % CHART_COLORS.length] }))
    : ADS_AND_TOTAL

  return {
    series,
    config: Object.fromEntries(series.map(({ key, name, color }) => [key, { label: name, color }])) satisfies ChartConfig,
    rows: groupBy ? getGroupRows(props) : getOutcomeRows(props),
    maxLength: groupBy ? 'dataMax' : 100,
    splits: groupBy ? COMPARISON_SPLITS : [],
    settings: useChartSettings(props, groupBy ? MONEY_METRICS : OUTCOMES),
    caption: groupBy
      ? `${new Intl.ListFormat('en-GB').format(details.map((detail) => detail.labelEn))} by ${GROUP_BY_LABELS[groupBy].toLowerCase()}`
      : 'Our ads and the business total',
    footnote: groupBy ? null : 'Each outcome has its own scale. The two numbers are never added.',
  }
}
