import type { ChartRow } from '@/pages/Builder/components/elements/hooks/types'

/** One bar color with its name in the legend. */
export interface ComparisonSeries {
  key: string
  name: string
  color: string
}

/** The bar lengths by series key. */
export interface ComparisonRow extends ChartRow {
  [seriesKey: string]: unknown
}
