import { useEditableDetails } from '@/pages/Builder/components/elements/hooks/useEditableDetails'
import { KPI_METRIC_ORDER } from '@/pages/Builder/components/elements/KpiCardsElement/const'
import type { KpiCardView } from '@/pages/Builder/components/elements/KpiCardsElement/types'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { formatMetricValue } from '@/pages/Builder/components/elements/utils'
import { getMetric } from '@/pages/Builder/metricDictionary/utils'

export const useKpiCardsElement = (props: ElementProps) => {
  const { details, editingId, draggingId, addDetail, ...rest } = useEditableDetails(props)

  const { totals: values, changes } = props.data

  const cards: KpiCardView[] = details.map(({ id, metricKey, metricVersion, labelEn }) => ({
    id,
    label: labelEn || getMetric(metricKey, metricVersion).nameEn,
    value: formatMetricValue(values[metricKey], metricKey),
    change: values[metricKey] === undefined ? 'No data for this platform' : changes[metricKey] ? `${changes[metricKey]} vs ${props.comparedWith}` : '',
    isEditing: id === editingId,
    isDragging: id === draggingId,
  }))

  return { ...rest, cards, addCard: () => addDetail(KPI_METRIC_ORDER) }
}
