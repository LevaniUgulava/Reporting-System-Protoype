/** A KPI card as the template renders it. */
export interface KpiCardView {
  id: string
  /** The typed name, or the metric's own name when it is empty. */
  label: string
  value: string
  change: string
  /** Its popover is open. */
  isEditing: boolean
  isDragging: boolean
}
