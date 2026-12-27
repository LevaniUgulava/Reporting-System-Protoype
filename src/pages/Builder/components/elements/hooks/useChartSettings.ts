import { useState, type MouseEvent } from 'react'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { METRICS } from '@/pages/Builder/metricDictionary/const'
import { hasMetric, isSpecialSplit } from '@/pages/Builder/sampleData/utils'
import { createDetail } from '@/pages/Builder/store/utils'
import type { GroupBy, MetricKey } from '@/pages/Builder/types'
import { isMetricKey } from '@/pages/Builder/utils'

/** The ⋮ popover: the chart's metrics (its details) and how it is split. `allowedMetrics` limits what can be chosen. */
export const useChartSettings = ({ element, onChange }: ElementProps, allowedMetrics?: MetricKey[]) => {
  /** The ⋮ button while the popover is open. */
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const { type, details, groupBy, splitBy, platforms } = element

  const used = details.map((detail) => detail.metricKey)
  const nextMetric = (allowedMetrics ?? Object.keys(METRICS).filter(isMetricKey)).find(
    (metricKey) => !used.includes(metricKey) && hasMetric(groupBy, metricKey, platforms, splitBy),
  )

  return {
    anchor,
    details,
    groupBy,
    splitBy,
    platforms,
    allowedMetrics,
    /** Stages, targets and the like can't be divided further. */
    canSplit: groupBy !== null && !isSpecialSplit(groupBy),
    /** With a second split the chart keeps one metric, or it is unreadable. */
    canAddMetric: nextMetric !== undefined && splitBy === null,
    toggle: ({ currentTarget }: MouseEvent<HTMLButtonElement>) => setAnchor(anchor ? null : currentTarget),
    close: () => setAnchor(null),
    changeMetric: (id: string, metricKey: MetricKey) =>
      onChange?.({ ...element, details: details.map((detail) => (detail.id === id ? createDetail(metricKey) : detail)) }),
    addMetric: () => {
      if (nextMetric) onChange?.({ ...element, details: [...details, createDetail(nextMetric)] })
    },
    removeMetric: (id: string) => onChange?.({ ...element, details: details.filter((detail) => detail.id !== id) }),
    /** The two splits are never the same: a heat map turns around, any other chart drops the second one. */
    changeGroupBy: (next: GroupBy) => {
      const isSame = next === splitBy
      const nextSplit = isSame && type === 'heat_map' ? groupBy : isSame || isSpecialSplit(next) ? null : splitBy
      onChange?.({ ...element, groupBy: next, splitBy: nextSplit })
    },
    changeSplitBy: (next: GroupBy | null) => onChange?.({ ...element, splitBy: next, details: next ? details.slice(0, 1) : details }),
  }
}
