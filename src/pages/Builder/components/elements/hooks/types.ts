/** One row of chart data. `texts` holds the formatted value of each series by its data key; tooltips read it. */
export interface ChartRow {
  label: string
  texts: Record<string, string>
}

/** One color of a chart with a second split, e.g. Meta. */
export interface SplitSeries {
  key: string
  label: string
  color: string
}

/** One group of a chart with a second split. `values` holds the number of each series by its key. */
export interface SplitRow extends ChartRow {
  values: Record<string, number>
}

/** One bar, column or funnel stage. */
export interface ChartGroupView extends ChartRow {
  value: number
  /** Written next to the bar or above the column. */
  valueLabel: string
}
