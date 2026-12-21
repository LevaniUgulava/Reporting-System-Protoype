import type { KpiCardView } from '@/pages/Builder/components/elements/KpiCardsElement/types'

export interface KpiCardItemProps {
  card: KpiCardView
  onOpen: (id: number) => void
  onDragStart: (id: number) => void
  onDragOver: (id: number) => void
  onDragEnd: () => void
}
