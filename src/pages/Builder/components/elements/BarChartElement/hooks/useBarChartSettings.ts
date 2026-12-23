import { useState, type MouseEvent } from 'react'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { createDetail } from '@/pages/Builder/store/utils'
import type { GroupBy, MetricKey } from '@/pages/Builder/types'

/** The ⋮ popover: the chart's one metric (its only detail) and how it is split. */
export const useBarChartSettings = ({ element, onChange }: ElementProps) => {
  /** The ⋮ button while the popover is open. */
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)

  return {
    anchor,
    detail: element.details.at(0) ?? null,
    groupBy: element.groupBy,
    platforms: element.platforms,
    toggle: ({ currentTarget }: MouseEvent<HTMLButtonElement>) => setAnchor(anchor ? null : currentTarget),
    close: () => setAnchor(null),
    changeMetric: (metricKey: MetricKey) => onChange?.({ ...element, details: [createDetail(metricKey)] }),
    changeGroupBy: (groupBy: GroupBy) => onChange?.({ ...element, groupBy }),
  }
}
