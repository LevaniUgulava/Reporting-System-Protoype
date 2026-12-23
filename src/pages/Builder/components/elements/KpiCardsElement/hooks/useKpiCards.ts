import { useState } from 'react'
import { KPI_METRIC_ORDER, NO_CHANGES_MESSAGE } from '@/pages/Builder/components/elements/KpiCardsElement/const'
import type { CardDraft } from '@/pages/Builder/components/elements/KpiCardsElement/types'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { METRICS } from '@/pages/Builder/sampleData/const'
import { createDetail, moveItem } from '@/pages/Builder/store/utils'
import type { ElementDetail } from '@/pages/Builder/types'

/** Cards of one KPI element (its details): edit, add, remove, reorder. Every change is saved through `onChange`. */
export const useKpiCards = ({ element, onChange }: ElementProps) => {
  const [lastChange, setLastChange] = useState(NO_CHANGES_MESSAGE)
  /** While dragging, the new order lives here. It is saved once, on drop, as one undo step. */
  const [drag, setDrag] = useState<{ id: string; cards: ElementDetail[] } | null>(null)

  const cards = drag?.cards ?? element.details

  const saveCards = (details: ElementDetail[], message: string) => {
    onChange?.({ ...element, details })
    setLastChange(message)
  }

  const updateCard = (id: string, draft: CardDraft) => {
    const { en, ka } = METRICS[draft.metricKey]
    const saved: CardDraft = { ...draft, labelEn: draft.labelEn || en, labelKa: draft.labelKa || ka }
    saveCards(
      cards.map((card) => (card.id === id ? { ...card, ...saved } : card)),
      `Saved: card now shows ${saved.labelEn}`,
    )
  }

  const removeCard = (id: string) => {
    const removed = cards.find((card) => card.id === id)
    if (!removed) return
    saveCards(
      cards.filter((card) => card.id !== id),
      `Removed card: ${removed.labelEn}`,
    )
  }

  /** Adds a card with the first metric not used yet and returns it. */
  const addCard = (): ElementDetail => {
    const used = new Set(cards.map((card) => card.metricKey))
    const card = createDetail(KPI_METRIC_ORDER.find((key) => !used.has(key)) ?? KPI_METRIC_ORDER[0])
    saveCards([...cards, card], `Added card: ${card.labelEn}`)
    return card
  }

  const startDrag = (id: string) => setDrag({ id, cards: element.details })

  const dragOver = (targetId: string) => {
    if (!drag || drag.id === targetId) return
    const next = moveItem(drag.cards, (card) => card.id, drag.id, targetId)
    if (next) setDrag({ ...drag, cards: next })
  }

  const endDrag = () => {
    if (!drag) return
    const position = drag.cards.findIndex((card) => card.id === drag.id)
    const startPosition = element.details.findIndex((card) => card.id === drag.id)
    if (position !== startPosition) {
      saveCards(drag.cards, `Moved ${drag.cards[position].labelEn} to position ${position + 1}`)
    }
    setDrag(null)
  }

  return { cards, lastChange, draggingId: drag?.id ?? null, updateCard, removeCard, addCard, startDrag, dragOver, endDrag }
}
