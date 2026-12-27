import { GROUP_BY_LABELS } from '@/pages/Builder/components/elements/GroupBySelect/const'
import { MAX_WIDE_COLUMNS } from '@/pages/Builder/components/elements/HeatMapElement/const'
import { useChartSettings } from '@/pages/Builder/components/elements/hooks/useChartSettings'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { formatMetricValue, formatShortValue, getSplitText } from '@/pages/Builder/components/elements/utils'

/** Cell color: one hue, from light (low) to full (high). */
const getCellColor = (share: number) => `color-mix(in oklab, var(--color-chart-2) ${Math.round(6 + share * 94)}%, var(--color-white))`

/** One metric in a grid: the first split is the rows (e.g. age), the second the columns (e.g. gender). */
export const useHeatMapElement = (props: ElementProps) => {
  const { details, groupBy, splitBy } = props.element
  const { groups, splitLabels = [] } = props.data
  const detail = details.at(0)
  const metricKey = detail?.metricKey ?? 'orders'

  const shown = new Set(groups.flatMap(({ parts = [] }) => parts.map((part) => part.label)))
  const columns = splitLabels.filter((label) => shown.has(label))
  const numbers = groups
    .flatMap(({ parts = [] }) => parts.map((part) => part.values[metricKey]))
    .filter((value) => typeof value === 'number')
  const max = Math.max(...numbers)

  const formatCell = (value?: number | string) =>
    typeof value === 'number' && columns.length > MAX_WIDE_COLUMNS ? formatShortValue(value, metricKey) : formatMetricValue(value, metricKey)

  return {
    settings: useChartSettings(props),
    isEmpty: numbers.length === 0,
    caption: `${detail?.labelEn ?? ''} by ${getSplitText(groupBy, splitBy)}`,
    rowTitle: groupBy ? GROUP_BY_LABELS[groupBy] : '',
    columns,
    rows: groups.map(({ label, parts = [] }) => ({
      label,
      cells: columns.map((column) => {
        const value = parts.find((part) => part.label === column)?.values[metricKey]
        return {
          column,
          text: formatCell(value),
          color: typeof value === 'number' && max > 0 ? getCellColor(value / max) : undefined,
        }
      }),
    })),
    scaleColor: `linear-gradient(to right, ${getCellColor(0)}, ${getCellColor(1)})`,
  }
}
