import type { KpiCardView } from '@/pages/Builder/components/elements/KpiCardsElement/types'

export interface KpiCardItemProps {
  card: KpiCardView
  /** Opens or closes the card's popover. */
  onToggle: (id: string, button: HTMLElement) => void
  onDragStart: (id: string) => void
  onDragOver: (id: string) => void
  onDragEnd: () => void
}
