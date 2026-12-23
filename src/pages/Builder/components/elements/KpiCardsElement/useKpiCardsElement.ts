import { REPORT } from '@/pages/Builder/const'
import { METRICS } from '@/pages/Builder/sampleData/const'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { KPI_METRIC_OPTIONS } from '@/pages/Builder/components/elements/KpiCardsElement/const'
import { useCardEditor } from '@/pages/Builder/components/elements/KpiCardsElement/hooks/useCardEditor'
import { useKpiCards } from '@/pages/Builder/components/elements/KpiCardsElement/hooks/useKpiCards'
import type { KpiCardView } from '@/pages/Builder/components/elements/KpiCardsElement/types'

export const useKpiCardsElement = (props: ElementProps) => {
  const kpi = useKpiCards(props)
  const editor = useCardEditor()

  const cards: KpiCardView[] = kpi.cards.map((card) => ({
    id: card.id,
    label: card.labelEn,
    value: METRICS[card.metricKey].value,
    change: METRICS[card.metricKey].change,
    isEditing: card.id === editor.editingId,
    isDragging: card.id === kpi.draggingId,
  }))

  const openCard = (id: string) => {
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

  const draftMetric = editor.draft ? METRICS[editor.draft.metricKey] : null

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
          context: props.element.title,
          metricOptions: KPI_METRIC_OPTIONS,
          formula: draftMetric?.formula ?? '',
          direction: draftMetric?.direction ?? '',
          comparedWith: REPORT.comparedWith,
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
