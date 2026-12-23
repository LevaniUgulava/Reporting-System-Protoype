export interface ColumnView {
  id: string
  /** The typed name, or the metric's own name when it is empty. */
  label: string
  /** Its popover is open. */
  isEditing: boolean
  isDragging: boolean
}

export interface RowView {
  label: string
  cells: { columnId: string; value: string }[]
}
