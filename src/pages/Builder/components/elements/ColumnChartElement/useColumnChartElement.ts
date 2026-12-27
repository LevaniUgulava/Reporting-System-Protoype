import { MAX_LABELED_COLUMNS } from '@/pages/Builder/components/elements/ColumnChartElement/const'
import { getSplitConfig, getSplitRows, getSplitSeries } from '@/pages/Builder/components/elements/hooks/splitSeries'
import { useChart } from '@/pages/Builder/components/elements/hooks/useChart'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { formatShortValue, getSplitText, sortGroups } from '@/pages/Builder/components/elements/utils'
import { METRICS } from '@/pages/Builder/metricDictionary/const'

/** One column per group. With a second split its parts are stacked, or side by side when they can't be added up (e.g. ROAS). */
export const useColumnChartElement = (props: ElementProps) => {
  const chart = useChart(props)
  const { details, groupBy, splitBy } = props.element
  const detail = details.at(0)
  const metricKey = detail?.metricKey
  const isStacked = metricKey !== undefined && METRICS[metricKey].summable

  const series = splitBy ? getSplitSeries(props.data) : []
  const groups = groupBy ? sortGroups(props.data.groups, groupBy, metricKey) : []
  const splitColumns = metricKey
    ? getSplitRows(groups, series, metricKey).map((row) => {
        const total = groups.find((group) => group.label === row.label)?.values[metricKey]
        return {
          ...row,
          /** A stacked column needs every part, so its total is written on top of the last one. */
          values: isStacked ? { ...Object.fromEntries(series.map(({ key }) => [key, 0])), ...row.values } : row.values,
          valueLabel: typeof total === 'number' ? formatShortValue(total, metricKey) : '',
        }
      })
    : []

  return {
    ...chart,
    caption: splitBy ? `${detail?.labelEn ?? ''} by ${getSplitText(groupBy, splitBy)}` : chart.caption,
    isSplit: splitBy !== null,
    isEmpty: splitBy ? splitColumns.length === 0 : chart.groups.length === 0,
    isStacked,
    series,
    splitConfig: getSplitConfig(series),
    splitColumns,
    /** Short values, e.g. "12.4K": the columns are narrow. */
    columns: chart.groups.map((group) => ({
      ...group,
      valueLabel: metricKey ? formatShortValue(group.value, metricKey) : '',
    })),
    hasLabels: chart.groups.length <= MAX_LABELED_COLUMNS,
  }
}
