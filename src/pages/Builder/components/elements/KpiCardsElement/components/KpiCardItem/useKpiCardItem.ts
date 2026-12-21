import type { DragEvent } from 'react'
import { CARD_STATE_CLASSES } from '@/pages/Builder/components/elements/KpiCardsElement/components/KpiCardItem/const'
import type { KpiCardItemProps } from '@/pages/Builder/components/elements/KpiCardsElement/components/KpiCardItem/types'

export const useKpiCardItem = ({ card, onOpen, onDragStart, onDragOver }: KpiCardItemProps) => {
  const stateClassName = card.isDragging
    ? CARD_STATE_CLASSES.dragging
    : card.isEditing
      ? CARD_STATE_CLASSES.editing
      : CARD_STATE_CLASSES.idle

  const handleDragStart = (event: DragEvent<HTMLButtonElement>) => {
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', String(card.id))
    onDragStart(card.id)
  }

  const handleDragOver = (event: DragEvent<HTMLButtonElement>) => {
    event.preventDefault()
    onDragOver(card.id)
  }

  const handleDrop = (event: DragEvent<HTMLButtonElement>) => event.preventDefault()

  const handleClick = () => onOpen(card.id)

  return { stateClassName, handleDragStart, handleDragOver, handleDrop, handleClick }
}
