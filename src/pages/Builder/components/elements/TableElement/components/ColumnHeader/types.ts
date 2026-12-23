import type { ColumnView } from '@/pages/Builder/components/elements/TableElement/types'

export interface ColumnHeaderProps {
  column: ColumnView
  isEdit: boolean
  /** Opens or closes the column's popover. */
  onToggle: (id: string, button: HTMLElement) => void
  onDragStart: (id: string) => void
  onDragOver: (id: string) => void
  onDragEnd: () => void
}
