import { useId } from 'react'
import { CHART_COLORS } from '@/pages/Builder/components/elements/hooks/const'
import { GROUP_BY_LABELS } from '@/pages/Builder/components/elements/GroupBySelect/const'
import type { ChartGroupView } from '@/pages/Builder/components/elements/hooks/types'
import { useChartSettings } from '@/pages/Builder/components/elements/hooks/useChartSettings'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { formatMetricValue, formatShortValue, getGroups } from '@/pages/Builder/components/elements/utils'

/** One small chart per metric: spend and orders have different units, so they never share an axis. */
export const useLineChartElement = (props: ElementProps) => {
  const { details, groupBy, platforms } = props.element
  /** Pointing at a day in one chart shows it in the others too. */
  const syncId = useId()
  const settings = useChartSettings(props)

  const lines = details.map(({ id, metricKey, labelEn }, index) => ({
    id,
    name: labelEn,
    config: { value: { color: CHART_COLORS[index % CHART_COLORS.length] } },
    points: (groupBy ? getGroups(groupBy, platforms) : []).flatMap(({ label, values }): ChartGroupView[] => {
      const value = values[metricKey]
      if (typeof value !== 'number') return []
      const text = formatMetricValue(value, metricKey)
      return [{ label, value, valueLabel: text, texts: { value: text } }]
    }),
    formatTick: (value: number) => formatShortValue(value, metricKey),
  }))

  return {
    syncId,
    settings,
    lines: lines.filter((line) => line.points.length > 0),
    caption: `${new Intl.ListFormat('en-GB').format(details.map((detail) => detail.labelEn))} by ${groupBy ? GROUP_BY_LABELS[groupBy].toLowerCase() : ''}`,
  }
}
