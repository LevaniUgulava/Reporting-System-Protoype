export type MetricId = 'orders' | 'revenue' | 'spend' | 'cost_per_order' | 'roas' | 'aov'

export interface Metric {
  en: string
  ka: string
  value: string
  change: string
  formula: string
  direction: string
}

export interface KpiCard {
  id: number
  metric: MetricId
  en: string
  ka: string
}

export type CardDraft = Omit<KpiCard, 'id'>

/** A KPI card as the template renders it. */
export interface KpiCardView {
  id: number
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
