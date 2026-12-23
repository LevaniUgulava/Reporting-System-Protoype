/** A metric from the dictionary, with its sample value. */
export interface Metric {
  en: string
  ka: string
  value: string
  change: string
  formula: string
  direction: string
}

export interface TableColumn {
  label: string
  align: 'left' | 'right'
}

export interface TableData {
  columns: TableColumn[]
  /** First cell of each row is the row header. */
  rows: string[][]
}
