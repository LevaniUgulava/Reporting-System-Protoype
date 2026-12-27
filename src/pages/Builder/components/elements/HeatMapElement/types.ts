export interface HeatMapGrid {
  /** Heading of the first column, e.g. "Age". */
  rowTitle: string
  rows: string[]
  columns: string[]
  /** Label of the group in the data that belongs in this cell. */
  getLabel: (row: string, column: string) => string
}
