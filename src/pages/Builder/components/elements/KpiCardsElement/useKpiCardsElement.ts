import { useEditableDetails } from '@/pages/Builder/components/elements/hooks/useEditableDetails'
import { KPI_METRIC_ORDER } from '@/pages/Builder/components/elements/KpiCardsElement/const'
import type { KpiCardView } from '@/pages/Builder/components/elements/KpiCardsElement/types'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { METRICS } from '@/pages/Builder/sampleData/const'

export const useKpiCardsElement = (props: ElementProps) => {
  const { details, editingId, draggingId, addDetail, ...rest } = useEditableDetails(props)

  const cards: KpiCardView[] = details.map(({ id, metricKey, labelEn }) => ({
    id,
    label: labelEn || METRICS[metricKey].en,
    value: METRICS[metricKey].value,
    change: METRICS[metricKey].change,
    isEditing: id === editingId,
    isDragging: id === draggingId,
  }))

  return { ...rest, cards, addCard: () => addDetail(KPI_METRIC_ORDER) }
}
