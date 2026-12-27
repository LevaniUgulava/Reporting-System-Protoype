import type { ChartConfig } from '@/components/ui/chart'
import { CHART_COLORS, OTHER_COLOR } from '@/pages/Builder/components/elements/hooks/const'
import type { SplitRow, SplitSeries } from '@/pages/Builder/components/elements/hooks/types'
import { formatMetricValue } from '@/pages/Builder/components/elements/utils'
import { OTHER_PART } from '@/pages/Builder/sampleData/const'
import type { ElementData, GroupSample } from '@/pages/Builder/sampleData/types'
import type { MetricKey } from '@/pages/Builder/types'

/** One series per part of the second split. Colors follow the unfiltered parts, so a filter doesn't change them. */
export const getSplitSeries = ({ groups, splitLabels = [] }: ElementData): SplitSeries[] => {
  const shown = new Set(groups.flatMap(({ parts = [] }) => parts.map((part) => part.label)))
  return splitLabels.flatMap((label, index) =>
    shown.has(label) ? [{ key: `part${index}`, label, color: label === OTHER_PART ? OTHER_COLOR : CHART_COLORS[index % CHART_COLORS.length] }] : [],
  )
}

/** One row per group with the number of every series. A part without the number is left out. */
export const getSplitRows = (groups: GroupSample[], series: SplitSeries[], metricKey: MetricKey): SplitRow[] =>
  groups.flatMap(({ label, parts = [] }) => {
    const row: SplitRow = { label, texts: {}, values: {} }
    for (const { key, label: partLabel } of series) {
      const value = parts.find((part) => part.label === partLabel)?.values[metricKey]
      if (typeof value !== 'number') continue
      row.values[key] = value
      row.texts[`values.${key}`] = formatMetricValue(value, metricKey)
    }
    return Object.keys(row.values).length > 0 ? [row] : []
  })

/** Names for the legend. The colors are set on the lines and columns. */
export const getSplitConfig = (series: SplitSeries[]): ChartConfig =>
  Object.fromEntries(series.map(({ key, label }) => [`values.${key}`, { label }]))
