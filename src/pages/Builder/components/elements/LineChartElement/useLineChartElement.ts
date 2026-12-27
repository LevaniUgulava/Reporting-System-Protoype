import { useId } from 'react'
import { CHART_COLORS } from '@/pages/Builder/components/elements/hooks/const'
import { getSplitConfig, getSplitRows, getSplitSeries } from '@/pages/Builder/components/elements/hooks/splitSeries'
import type { SplitRow, SplitSeries } from '@/pages/Builder/components/elements/hooks/types'
import { useChartSettings } from '@/pages/Builder/components/elements/hooks/useChartSettings'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { formatMetricValue, formatShortValue, getSplitText } from '@/pages/Builder/components/elements/utils'

/**
 * One small chart per metric: spend and orders have different units, so they never share an axis.
 * A second split draws one line per part, e.g. per channel.
 */
export const useLineChartElement = (props: ElementProps) => {
  const { details, groupBy, splitBy } = props.element
  const { groups } = props.data
  /** Pointing at a day in one chart shows it in the others too. */
  const syncId = useId()
  const settings = useChartSettings(props)

  const charts = details.map(({ id, metricKey, labelEn }, index) => {
    const series: SplitSeries[] = splitBy
      ? getSplitSeries(props.data)
      : [{ key: 'all', label: labelEn, color: CHART_COLORS[index % CHART_COLORS.length] }]
    const points: SplitRow[] = splitBy
      ? getSplitRows(groups, series, metricKey)
      : groups.flatMap(({ label, values }) => {
          const value = values[metricKey]
          return typeof value === 'number'
            ? [{ label, values: { all: value }, texts: { 'values.all': formatMetricValue(value, metricKey) } }]
            : []
        })
    return {
      id,
      name: labelEn,
      series,
      config: getSplitConfig(series),
      points,
      formatTick: (value: number) => formatShortValue(value, metricKey),
    }
  })

  return {
    syncId,
    settings,
    hasLegend: splitBy !== null,
    charts: charts.filter((chart) => chart.points.length > 0),
    caption: `${new Intl.ListFormat('en-GB').format(details.map((detail) => detail.labelEn))} by ${getSplitText(groupBy, splitBy)}`,
  }
}
