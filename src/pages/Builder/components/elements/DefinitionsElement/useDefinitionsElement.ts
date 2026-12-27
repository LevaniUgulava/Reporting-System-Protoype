import { useEditableDetails } from '@/pages/Builder/components/elements/hooks/useEditableDetails'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { METRICS, SOURCE_LABELS } from '@/pages/Builder/metricDictionary/const'
import { getMetric, getMetricSources } from '@/pages/Builder/metricDictionary/utils'
import { isMetricKey } from '@/pages/Builder/utils'

/** One row per detail: the metric's dictionary row instead of its number. */
export const useDefinitionsElement = (props: ElementProps) => {
  const { details, editingId, toggle, addDetail, popover } = useEditableDetails(props)

  return {
    rows: details.map(({ id, metricKey, metricVersion, labelEn }) => {
      const metric = getMetric(metricKey, metricVersion)
      return {
        id,
        name: labelEn || metric.nameEn,
        description: metric.description,
        formula: metric.formula,
        sources: getMetricSources(metricKey, metric.version).map((source) => SOURCE_LABELS[source]).join(', '),
        attribution: metric.attribution,
        isDirectional: metric.type === 'directional',
        isEditing: id === editingId,
      }
    }),
    toggle,
    popover,
    addRow: () => addDetail(Object.keys(METRICS).filter(isMetricKey)),
  }
}
