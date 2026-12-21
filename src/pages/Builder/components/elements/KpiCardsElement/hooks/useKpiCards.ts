import { useState } from 'react'
import { KPI_METRIC_ORDER, METRICS, NO_CHANGES_MESSAGE } from '@/pages/Builder/components/elements/KpiCardsElement/const'
import type { CardDraft, KpiCard } from '@/pages/Builder/components/elements/KpiCardsElement/types'

/** Cards of one KPI element: edit, add, remove, reorder by drag. */
export const useKpiCards = (initialCards: KpiCard[]) => {
  const [cards, setCards] = useState(initialCards)
  const [lastChange, setLastChange] = useState(NO_CHANGES_MESSAGE)
  const [drag, setDrag] = useState<{ id: number; startIndex: number } | null>(null)

  const updateCard = (id: number, draft: CardDraft) => {
    const name = draft.en || METRICS[draft.metric].en
    setCards(
      cards.map((card) =>
        card.id === id ? { ...card, metric: draft.metric, en: name, ka: draft.ka || METRICS[draft.metric].ka } : card,
      ),
    )
    setLastChange(`Saved: card now shows ${name}`)
  }

  const removeCard = (id: number) => {
    const removed = cards.find((card) => card.id === id)
    setCards(cards.filter((card) => card.id !== id))
    if (removed) setLastChange(`Removed card: ${removed.en}`)
  }

  /** Adds a card with the first metric not used yet and returns it. */
  const addCard = (): KpiCard => {
    const used = new Set(cards.map((card) => card.metric))
    const metric = KPI_METRIC_ORDER.find((id) => !used.has(id)) ?? KPI_METRIC_ORDER[0]
    const card: KpiCard = {
      id: Math.max(0, ...cards.map((c) => c.id)) + 1,
      metric,
      en: METRICS[metric].en,
      ka: METRICS[metric].ka,
    }
    setCards([...cards, card])
    setLastChange(`Added card: ${card.en}`)
    return card
  }

  const startDrag = (id: number) => setDrag({ id, startIndex: cards.findIndex((card) => card.id === id) })

  const dragOver = (targetId: number) => {
    if (!drag || drag.id === targetId) return
    const from = cards.findIndex((card) => card.id === drag.id)
    const to = cards.findIndex((card) => card.id === targetId)
    if (from < 0 || to < 0) return
    const next = [...cards]
    const [moved] = next.splice(from, 1)
    next.splice(to, 0, moved)
    setCards(next)
  }

  const endDrag = () => {
    if (!drag) return
    const position = cards.findIndex((card) => card.id === drag.id)
    if (position !== drag.startIndex) setLastChange(`Moved ${cards[position].en} to position ${position + 1}`)
    setDrag(null)
  }

  return { cards, lastChange, draggingId: drag?.id ?? null, updateCard, removeCard, addCard, startDrag, dragOver, endDrag }
}
