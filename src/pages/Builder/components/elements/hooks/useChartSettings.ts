import { useState, type MouseEvent } from 'react'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { hasMetric } from '@/pages/Builder/components/elements/utils'
import { METRICS } from '@/pages/Builder/metricDictionary/const'
import { createDetail } from '@/pages/Builder/store/utils'
import type { GroupBy, MetricKey } from '@/pages/Builder/types'
import { isMetricKey } from '@/pages/Builder/utils'

/** The ⋮ popover: the chart's metrics (its details) and how it is split. `allowedMetrics` limits what can be chosen. */
export const useChartSettings = ({ element, onChange }: ElementProps, allowedMetrics?: MetricKey[]) => {
  /** The ⋮ button while the popover is open. */
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const { details, groupBy, platforms } = element

  const used = details.map((detail) => detail.metricKey)
  const nextMetric = (allowedMetrics ?? Object.keys(METRICS).filter(isMetricKey)).find(
    (metricKey) => !used.includes(metricKey) && hasMetric(groupBy, metricKey, platforms),
  )

  return {
    anchor,
    details,
    groupBy,
    platforms,
    allowedMetrics,
    canAddMetric: nextMetric !== undefined,
    toggle: ({ currentTarget }: MouseEvent<HTMLButtonElement>) => setAnchor(anchor ? null : currentTarget),
    close: () => setAnchor(null),
    changeMetric: (id: string, metricKey: MetricKey) =>
      onChange?.({ ...element, details: details.map((detail) => (detail.id === id ? createDetail(metricKey) : detail)) }),
    addMetric: () => {
      if (nextMetric) onChange?.({ ...element, details: [...details, createDetail(nextMetric)] })
    },
    removeMetric: (id: string) => onChange?.({ ...element, details: details.filter((detail) => detail.id !== id) }),
    changeGroupBy: (next: GroupBy) => onChange?.({ ...element, groupBy: next }),
  }
}
