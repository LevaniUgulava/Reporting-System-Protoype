/** One row of a sortable list. `K` is the key type, e.g. ModuleKey for modules or string for elements. */
export interface SortableListItemView<K extends string> {
  key: K
  label: string
  position: number
  /** Small line under the label, e.g. the element type. */
  meta?: string
  isSelected?: boolean
  isDragging: boolean
}

export type SortableListDirection = 'row' | 'column'

export interface SortableListProps<K extends string> {
  title: string
  /** Shown under the title when the list has items. */
  hint: string
  /** Shown instead of the list when it is empty. */
  emptyText: string
  items: SortableListItemView<K>[]
  /** `row` wraps short chips (modules), `column` stacks longer rows (elements). */
  direction?: SortableListDirection
  /** Optional: without it, rows can't be selected. */
  onSelect?: (key: K) => void
  onRemove: (key: K) => void
  onDragStart: (key: K) => void
  onDragOver: (key: K) => void
  onDragEnd: () => void
}
