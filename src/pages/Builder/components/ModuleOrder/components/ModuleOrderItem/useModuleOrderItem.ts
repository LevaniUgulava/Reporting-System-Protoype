import type { DragEvent } from 'react'
import { ORDER_ITEM_STATES } from '@/pages/Builder/components/ModuleOrder/components/ModuleOrderItem/const'
import type { ModuleOrderItemProps } from '@/pages/Builder/components/ModuleOrder/components/ModuleOrderItem/types'

export const useModuleOrderItem = ({ item, onSelect, onRemove, onDragStart, onDragOver }: ModuleOrderItemProps) => ({
  stateClassName: item.isDragging
    ? ORDER_ITEM_STATES.dragging
    : item.isSelected
      ? ORDER_ITEM_STATES.selected
      : ORDER_ITEM_STATES.idle,
  handleSelect: () => onSelect(item.key),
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
