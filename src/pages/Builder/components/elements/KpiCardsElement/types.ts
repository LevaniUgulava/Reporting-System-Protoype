import type { ElementDetail } from '@/pages/Builder/types'

/** A card (one `ElementDetail`) while it is edited in the dialog, before saving. */
export type CardDraft = Omit<ElementDetail, 'id'>

/** A KPI card as the template renders it. */
export interface KpiCardView {
  id: string
  label: string
  value: string
  change: string
  isEditing: boolean
  isDragging: boolean
}

export interface MetricOption {
  id: string
  label: string
  disabled?: boolean
}
