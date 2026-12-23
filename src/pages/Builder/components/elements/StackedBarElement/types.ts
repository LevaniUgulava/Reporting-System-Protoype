import type { ChartRow } from '@/pages/Builder/components/elements/hooks/types'

/** One bar: `shares` holds the percent of each segment by its data key. */
export interface ShareRow extends ChartRow {
  shares: Record<string, number>
  /** Percent written inside a segment. Missing when the segment is too small. */
  shareLabels: Record<string, string>
}
