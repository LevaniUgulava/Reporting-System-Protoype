import { GROUP_BY_LABELS } from '@/pages/Builder/components/elements/GroupBySelect/const'
import { HEAT_MAP_GRIDS, MAX_WIDE_COLUMNS } from '@/pages/Builder/components/elements/HeatMapElement/const'
import { useChartSettings } from '@/pages/Builder/components/elements/hooks/useChartSettings'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { formatMetricValue, formatShortValue } from '@/pages/Builder/components/elements/utils'

/** Cell color: one hue, from light (low) to full (high). */
const getCellColor = (share: number) => `color-mix(in oklab, var(--color-chart-2) ${Math.round(6 + share * 94)}%, var(--color-white))`

/** One metric in a grid, e.g. age by gender or weekday by hour. */
export const useHeatMapElement = (props: ElementProps) => {
  const { details, groupBy } = props.element
  const detail = details.at(0)
  const metricKey = detail?.metricKey ?? 'orders'
  const grid = groupBy ? HEAT_MAP_GRIDS[groupBy] : undefined
  const columns = grid?.columns ?? []

  const values = new Map(props.data.groups.map((group) => [group.label, group.values[metricKey]]))
  const numbers = [...values.values()].filter((value) => typeof value === 'number')
  const max = Math.max(...numbers)

  const formatCell = (value?: number | string) =>
    typeof value === 'number' && columns.length > MAX_WIDE_COLUMNS ? formatShortValue(value, metricKey) : formatMetricValue(value, metricKey)

  return {
    settings: useChartSettings(props),
    isEmpty: !grid || numbers.length === 0,
    caption: `${detail?.labelEn ?? ''} by ${groupBy ? GROUP_BY_LABELS[groupBy].toLowerCase() : ''}`,
    rowTitle: grid?.rowTitle ?? '',
    columns,
    rows: (grid?.rows ?? []).map((row) => ({
      label: row,
      cells: columns.map((column) => {
        const value = values.get(grid?.getLabel(row, column) ?? '')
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
