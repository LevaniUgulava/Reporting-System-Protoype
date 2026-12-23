/** One bar, column or funnel stage. */
export interface ChartGroupView {
  label: string
  value: string
  /** Compact value, e.g. "12.4K". */
  shortValue: string
  /** Funnel stages: share of the previous stage. Null for the first one and for other splits. */
  stepRate: string | null
  /** Width or height against the largest group, e.g. "64%". */
  size: string
}
