import type { ReactNode } from 'react'
import type { useChartSettings } from '@/pages/Builder/components/elements/hooks/useChartSettings'
import type { GroupBy } from '@/pages/Builder/types'

export interface ChartFrameProps {
  caption: string
  isEmpty: boolean
  isEdit: boolean
  settings: ReturnType<typeof useChartSettings>
  /** Splits to choose from. Default: all of them. Empty: the split is fixed. */
  groupByOptions?: GroupBy[]
  /** Shows the second split. Without it the chart has only one. */
  splitBy?: {
    label: string
    options: GroupBy[]
    /** A heat map always needs both sides. */
    isRequired?: boolean
    /** Name of the first split. Default: "Split by". */
    groupByLabel?: string
  }
  /** `fixed`: always the same metric (funnel). `many`: metrics can be added and removed. */
  metrics?: 'fixed' | 'one' | 'many'
  children: ReactNode
}
