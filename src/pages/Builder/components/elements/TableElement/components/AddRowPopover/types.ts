export interface AddRowPopoverProps {
  /** The table's split, e.g. "Campaign". */
  groupLabel: string
  /** Groups not in the table yet. */
  rows: string[]
  anchor: HTMLElement
  onAdd: (label: string) => void
  onClose: () => void
}
