import type { DragEvent } from 'react'
import { ITEM_STATES } from '@/pages/Builder/components/SortableList/components/SortableListItem/const'
import type { SortableListItemProps } from '@/pages/Builder/components/SortableList/components/SortableListItem/types'

export const useSortableListItem = <K extends string>({
  item,
  onSelect,
  onRemove,
  onDragStart,
  onDragOver,
}: SortableListItemProps<K>) => ({
  stateClassName: item.isDragging ? ITEM_STATES.dragging : item.isSelected ? ITEM_STATES.selected : ITEM_STATES.idle,
  isSelectable: Boolean(onSelect),
  handleSelect: () => onSelect?.(item.key),
  handleRemove: () => onRemove(item.key),
  handleDragStart: (event: DragEvent<HTMLLIElement>) => {
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', item.key)
    onDragStart(item.key)
  },
  handleDragOver: (event: DragEvent<HTMLLIElement>) => {
    event.preventDefault()
    onDragOver(item.key)
  },
  handleDrop: (event: DragEvent<HTMLLIElement>) => event.preventDefault(),
})
