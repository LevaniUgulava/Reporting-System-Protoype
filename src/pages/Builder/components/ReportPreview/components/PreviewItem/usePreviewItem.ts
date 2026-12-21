import type { DragEvent } from 'react'
import { PREVIEW_ITEM_STATES } from '@/pages/Builder/components/ReportPreview/components/PreviewItem/const'
import type { PreviewItemProps } from '@/pages/Builder/components/ReportPreview/components/PreviewItem/types'

export const usePreviewItem = ({ item, onSelect, onRemove, onDragStart, onDragOver }: PreviewItemProps) => ({
  stateClassName: item.isDragging
    ? PREVIEW_ITEM_STATES.dragging
    : item.isSelected
      ? PREVIEW_ITEM_STATES.selected
      : PREVIEW_ITEM_STATES.idle,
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
