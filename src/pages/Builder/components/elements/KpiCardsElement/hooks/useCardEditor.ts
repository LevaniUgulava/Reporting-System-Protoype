import { useState } from 'react'
import { METRICS } from '@/pages/Builder/components/elements/KpiCardsElement/const'
import type { CardDraft, KpiCard, MetricId } from '@/pages/Builder/components/elements/KpiCardsElement/types'

const isMetricId = (value: string): value is MetricId => value in METRICS

/** Which card is open in the edit dialog, and its unsaved draft. */
export const useCardEditor = () => {
  const [editingId, setEditingId] = useState<number | null>(null)
  const [draft, setDraft] = useState<CardDraft | null>(null)

  const open = (card: KpiCard) => {
    setEditingId(card.id)
    setDraft({ metric: card.metric, en: card.en, ka: card.ka })
  }

  const close = () => {
    setEditingId(null)
    setDraft(null)
  }

  const pickMetric = (value: string) => {
    if (!isMetricId(value)) return
    setDraft({ metric: value, en: METRICS[value].en, ka: METRICS[value].ka })
  }

  const setNameEn = (en: string) => setDraft((current) => (current ? { ...current, en } : current))
  const setNameKa = (ka: string) => setDraft((current) => (current ? { ...current, ka } : current))

  return { editingId, draft, open, close, pickMetric, setNameEn, setNameKa }
}
