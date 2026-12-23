/** One row of chart data. `texts` holds the formatted value of each series by its data key; tooltips read it. */
export interface ChartRow {
  label: string
  texts: Record<string, string>
}

/** One bar, column or funnel stage. */
export interface ChartGroupView extends ChartRow {
  value: number
  /** Written next to the bar or above the column. */
  valueLabel: string
}
