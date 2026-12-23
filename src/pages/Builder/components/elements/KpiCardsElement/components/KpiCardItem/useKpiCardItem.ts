import type { DragEvent, MouseEvent } from 'react'
import { CARD_STATE_CLASSES } from '@/pages/Builder/components/elements/KpiCardsElement/components/KpiCardItem/const'
import type { KpiCardItemProps } from '@/pages/Builder/components/elements/KpiCardsElement/components/KpiCardItem/types'

export const useKpiCardItem = ({ card, onToggle, onDragStart, onDragOver }: KpiCardItemProps) => {
  const stateClassName = card.isDragging
    ? CARD_STATE_CLASSES.dragging
    : card.isEditing
      ? CARD_STATE_CLASSES.editing
      : CARD_STATE_CLASSES.idle

  const handleDragStart = (event: DragEvent<HTMLDivElement>) => {
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', card.id)
    onDragStart(card.id)
  }

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    onDragOver(card.id)
  }

  const handleDrop = (event: DragEvent<HTMLDivElement>) => event.preventDefault()

  const handleToggle = (event: MouseEvent<HTMLButtonElement>) => onToggle(card.id, event.currentTarget)

  return { stateClassName, handleDragStart, handleDragOver, handleDrop, handleToggle }
}
