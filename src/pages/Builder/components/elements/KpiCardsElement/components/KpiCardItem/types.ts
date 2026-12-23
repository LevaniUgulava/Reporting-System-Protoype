import type { KpiCardView } from '@/pages/Builder/components/elements/KpiCardsElement/types'

export interface KpiCardItemProps {
  card: KpiCardView
  onOpen: (id: string) => void
  onDragStart: (id: string) => void
  onDragOver: (id: string) => void
  onDragEnd: () => void
}
