import type { ChangeEvent } from 'react'
import type { EditDetailPopoverProps } from '@/pages/Builder/components/elements/EditDetailPopover/types'
import { METRICS } from '@/pages/Builder/metricDictionary/const'
import { getMetric } from '@/pages/Builder/metricDictionary/utils'
import type { MetricKey } from '@/pages/Builder/types'

export const useEditDetailPopover = ({ detail, onChange, onRemove }: EditDetailPopoverProps) => ({
  metric: getMetric(detail.metricKey, detail.metricVersion),
  /** Another metric also brings its own names. */
  handleMetricChange: (metricKey: MetricKey) =>
    onChange(detail.id, {
      metricKey,
      metricVersion: null,
      labelEn: METRICS[metricKey].nameEn,
      labelKa: METRICS[metricKey].nameKa,
    }),
  handleNameEnChange: (event: ChangeEvent<HTMLInputElement>) =>
    onChange(detail.id, { labelEn: event.target.value }, `detail:${detail.id}:labelEn`),
  handleNameKaChange: (event: ChangeEvent<HTMLInputElement>) =>
    onChange(detail.id, { labelKa: event.target.value }, `detail:${detail.id}:labelKa`),
  handleRemove: () => onRemove(detail.id),
})
