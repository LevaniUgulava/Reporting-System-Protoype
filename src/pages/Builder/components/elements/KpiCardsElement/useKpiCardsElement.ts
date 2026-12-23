import { useEditableDetails } from '@/pages/Builder/components/elements/hooks/useEditableDetails'
import { KPI_METRIC_ORDER } from '@/pages/Builder/components/elements/KpiCardsElement/const'
import type { KpiCardView } from '@/pages/Builder/components/elements/KpiCardsElement/types'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { formatMetricValue } from '@/pages/Builder/components/elements/utils'
import { getMetric } from '@/pages/Builder/metricDictionary/utils'
import { METRIC_CHANGES } from '@/pages/Builder/sampleData/const'
import { getTotalValues } from '@/pages/Builder/sampleData/utils'

export const useKpiCardsElement = (props: ElementProps) => {
  const { details, editingId, draggingId, addDetail, ...rest } = useEditableDetails(props)

  const values = getTotalValues(props.element.platforms)

  const cards: KpiCardView[] = details.map(({ id, metricKey, metricVersion, labelEn }) => ({
    id,
    label: labelEn || getMetric(metricKey, metricVersion).nameEn,
    value: formatMetricValue(values[metricKey], metricKey),
    change: values[metricKey] === undefined ? 'No data for this platform' : (METRIC_CHANGES[metricKey] ?? ''),
    isEditing: id === editingId,
    isDragging: id === draggingId,
  }))

  return { ...rest, cards, addCard: () => addDetail(KPI_METRIC_ORDER) }
}
