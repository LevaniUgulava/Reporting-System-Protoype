import { useState } from 'react'
import type { CardDraft } from '@/pages/Builder/components/elements/KpiCardsElement/types'
import { METRICS } from '@/pages/Builder/sampleData/const'
import type { ElementDetail, MetricKey } from '@/pages/Builder/types'

const isMetricKey = (value: string): value is MetricKey => value in METRICS

/** Which card is open in the edit dialog, and its unsaved draft. */
export const useCardEditor = () => {
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draft, setDraft] = useState<CardDraft | null>(null)

  const open = (card: ElementDetail) => {
    setEditingId(card.id)
    setDraft({ metricKey: card.metricKey, labelEn: card.labelEn, labelKa: card.labelKa })
  }

  const close = () => {
    setEditingId(null)
    setDraft(null)
  }

  const pickMetric = (value: string) => {
    if (!isMetricKey(value)) return
    setDraft({ metricKey: value, labelEn: METRICS[value].en, labelKa: METRICS[value].ka })
  }

  const setNameEn = (labelEn: string) => setDraft((current) => (current ? { ...current, labelEn } : current))
  const setNameKa = (labelKa: string) => setDraft((current) => (current ? { ...current, labelKa } : current))

  return { editingId, draft, open, close, pickMetric, setNameEn, setNameKa }
}
