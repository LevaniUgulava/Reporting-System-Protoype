import type { ChartConfig } from '@/components/ui/chart'
import { CHART_COLORS, CHART_TEXT_COLORS } from '@/pages/Builder/components/elements/hooks/const'
import { GROUP_BY_LABELS } from '@/pages/Builder/components/elements/GroupBySelect/const'
import { useChartSettings } from '@/pages/Builder/components/elements/hooks/useChartSettings'
import { MIN_LABELED_SHARE, SHARE_METRICS } from '@/pages/Builder/components/elements/StackedBarElement/const'
import type { ShareRow } from '@/pages/Builder/components/elements/StackedBarElement/types'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { formatMetricValue, getGroups } from '@/pages/Builder/components/elements/utils'

/** One bar per metric, each 100% wide, split into groups (e.g. channels). */
export const useStackedBarElement = (props: ElementProps) => {
  const { details, groupBy, platforms } = props.element
  const settings = useChartSettings(props, SHARE_METRICS)
  const groups = groupBy ? getGroups(groupBy, platforms) : []

  /** Colors follow the unfiltered groups, so a platform filter doesn't change them. */
  const allLabels = groupBy ? getGroups(groupBy, []).map((group) => group.label) : []
  const segments = groups.map(({ label }) => {
    const index = allLabels.indexOf(label) % CHART_COLORS.length
    return { key: `segment${index}`, label, color: CHART_COLORS[index], textColor: CHART_TEXT_COLORS[index] }
  })

  const rows = details.flatMap(({ metricKey, labelEn }): ShareRow[] => {
    const values = groups.map((group) => Number(group.values[metricKey] ?? 0))
    const total = values.reduce((sum, value) => sum + value, 0)
    if (total === 0) return []
    const row: ShareRow = { label: labelEn, texts: {}, shares: {}, shareLabels: {} }
    segments.forEach(({ key }, index) => {
      const share = (values[index] / total) * 100
      row.shares[key] = share
      row.texts[`shares.${key}`] = `${share.toFixed(0)}% · ${formatMetricValue(values[index], metricKey)}`
      if (share >= MIN_LABELED_SHARE) row.shareLabels[key] = `${share.toFixed(0)}%`
    })
    return [row]
  })

  return {
    rows,
    segments,
    settings,
    /** Names for the legend. The colors are set on the bars. */
    config: Object.fromEntries(segments.map(({ key, label }) => [`shares.${key}`, { label }])) satisfies ChartConfig,
    caption: `Share by ${groupBy ? GROUP_BY_LABELS[groupBy].toLowerCase() : ''}`,
  }
}
