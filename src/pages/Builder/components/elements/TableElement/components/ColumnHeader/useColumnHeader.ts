import type { DragEvent, MouseEvent } from 'react'
import type { ColumnHeaderProps } from '@/pages/Builder/components/elements/TableElement/components/ColumnHeader/types'

export const useColumnHeader = ({ column, onToggle, onDragStart, onDragOver, onDragEnd }: ColumnHeaderProps) => ({
  handleToggle: (event: MouseEvent<HTMLButtonElement>) => onToggle(column.id, event.currentTarget),
  dragHandlers: {
    onDragStart: (event: DragEvent<HTMLTableCellElement>) => {
      event.dataTransfer.effectAllowed = 'move'
      event.dataTransfer.setData('text/plain', column.id)
      onDragStart(column.id)
    },
    onDragOver: (event: DragEvent<HTMLTableCellElement>) => {
      event.preventDefault()
      onDragOver(column.id)
    },
    onDrop: (event: DragEvent<HTMLTableCellElement>) => event.preventDefault(),
    onDragEnd,
  },
})
