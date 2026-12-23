import type { ReactNode } from 'react'
import type { useChartSettings } from '@/pages/Builder/components/elements/hooks/useChartSettings'
import type { GroupBy } from '@/pages/Builder/types'

export interface ChartFrameProps {
  caption: string
  isEmpty: boolean
  isEdit: boolean
  settings: ReturnType<typeof useChartSettings>
  /** Splits to choose from. Default: all of them. */
  groupByOptions?: GroupBy[]
  /** False when the chart always shows the same metric (funnel). */
  canChangeMetric?: boolean
  children: ReactNode
}
