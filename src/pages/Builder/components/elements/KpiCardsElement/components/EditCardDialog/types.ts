import type { CardDraft, MetricOption } from '@/pages/Builder/components/elements/KpiCardsElement/types'

export interface EditCardDialogProps {
  draft: CardDraft
  /** Where the card lives, e.g. the element title. */
  context: string
  metricOptions: MetricOption[]
  formula: string
  direction: string
  comparedWith: string
  position: number
  count: number
  pickMetric: (metric: string) => void
  setNameEn: (name: string) => void
  setNameKa: (name: string) => void
  save: () => void
  remove: () => void
  close: () => void
}
