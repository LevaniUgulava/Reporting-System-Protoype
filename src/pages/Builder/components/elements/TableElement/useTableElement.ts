import { GROUP_BY_LABELS } from '@/pages/Builder/components/elements/GroupBySelect/const'
import { useEditableDetails } from '@/pages/Builder/components/elements/hooks/useEditableDetails'
import { useTableRows } from '@/pages/Builder/components/elements/TableElement/hooks/useTableRows'
import type { ColumnView, RowView } from '@/pages/Builder/components/elements/TableElement/types'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { formatMetricValue } from '@/pages/Builder/components/elements/utils'
import { METRICS } from '@/pages/Builder/metricDictionary/const'
import { getMetric } from '@/pages/Builder/metricDictionary/utils'
import { hasMetric } from '@/pages/Builder/sampleData/utils'
import { isMetricKey } from '@/pages/Builder/utils'

/** One column per metric (the details), one row per group. The numbers come from the data and are never saved. */
export const useTableElement = (props: ElementProps) => {
  const { groupBy, platforms } = props.element
  const { details, editingId, draggingId, addDetail, popover, ...columnActions } = useEditableDetails(props)
  const { visibleGroups, popover: rowPopover, ...rowActions } = useTableRows(props)

  const columns: ColumnView[] = details.map(({ id, metricKey, metricVersion, labelEn }) => ({
    id,
    label: labelEn || getMetric(metricKey, metricVersion).nameEn,
    isEditing: id === editingId,
    isDragging: id === draggingId,
  }))

  const rows: RowView[] = visibleGroups.map(({ label, values }) => ({
    label,
    cells: details.map(({ id, metricKey }) => ({ columnId: id, value: formatMetricValue(values[metricKey], metricKey) })),
  }))

  return {
    columns,
    rows,
    groupBy,
    groupLabel: groupBy ? GROUP_BY_LABELS[groupBy] : '',
    columnPopover: popover,
    rowPopover,
    ...columnActions,
    ...rowActions,
    /** Adds the first metric not used yet that has data for this split. */
    addColumn: () =>
      addDetail(Object.keys(METRICS).filter(isMetricKey).filter((metricKey) => hasMetric(groupBy, metricKey, platforms))),
  }
}
