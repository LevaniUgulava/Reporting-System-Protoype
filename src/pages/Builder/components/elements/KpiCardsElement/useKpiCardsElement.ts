import { REPORT_META } from '@/pages/Builder/const'
import type { ElementTemplate } from '@/pages/Builder/types'
import { DEFAULT_KPI_CARDS, KPI_METRIC_OPTIONS, KPI_SAMPLES, METRICS } from '@/pages/Builder/components/elements/KpiCardsElement/const'
import { useCardEditor } from '@/pages/Builder/components/elements/KpiCardsElement/hooks/useCardEditor'
import { useKpiCards } from '@/pages/Builder/components/elements/KpiCardsElement/hooks/useKpiCards'
import type { KpiCardView } from '@/pages/Builder/components/elements/KpiCardsElement/types'

export const useKpiCardsElement = (element: ElementTemplate) => {
  const kpi = useKpiCards(KPI_SAMPLES[element.key] ?? DEFAULT_KPI_CARDS)
  const editor = useCardEditor()

  const cards: KpiCardView[] = kpi.cards.map((card) => ({
    id: card.id,
    label: card.en,
    value: METRICS[card.metric].value,
    change: METRICS[card.metric].change,
    isEditing: card.id === editor.editingId,
    isDragging: card.id === kpi.draggingId,
  }))

  const openCard = (id: number) => {
    const card = kpi.cards.find((c) => c.id === id)
    if (card && kpi.draggingId === null) editor.open(card)
  }

  const addCard = () => editor.open(kpi.addCard())

  const saveCard = () => {
    if (editor.editingId !== null && editor.draft) kpi.updateCard(editor.editingId, editor.draft)
    editor.close()
  }

  const removeCard = () => {
    if (editor.editingId !== null) kpi.removeCard(editor.editingId)
    editor.close()
  }

  const draftMetric = editor.draft ? METRICS[editor.draft.metric] : null

  return {
    cards,
    lastChange: kpi.lastChange,
    openCard,
    addCard,
    startDrag: kpi.startDrag,
    dragOver: kpi.dragOver,
    endDrag: kpi.endDrag,
    dialog: editor.draft
      ? {
          draft: editor.draft,
          context: element.title,
          metricOptions: KPI_METRIC_OPTIONS,
          formula: draftMetric?.formula ?? '',
          direction: draftMetric?.direction ?? '',
          comparedWith: REPORT_META.comparedWith,
          position: kpi.cards.findIndex((card) => card.id === editor.editingId) + 1,
          count: kpi.cards.length,
          pickMetric: editor.pickMetric,
          setNameEn: editor.setNameEn,
          setNameKa: editor.setNameKa,
          save: saveCard,
          remove: removeCard,
          close: editor.close,
        }
      : null,
  }
}
