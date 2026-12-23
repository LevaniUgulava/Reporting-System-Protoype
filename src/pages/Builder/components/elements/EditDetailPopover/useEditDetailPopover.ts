import type { ChangeEvent } from 'react'
import type { EditDetailPopoverProps } from '@/pages/Builder/components/elements/EditDetailPopover/types'
import { METRICS } from '@/pages/Builder/sampleData/const'
import type { MetricKey } from '@/pages/Builder/types'

export const useEditDetailPopover = ({ detail, onChange, onRemove }: EditDetailPopoverProps) => ({
  metric: METRICS[detail.metricKey],
  /** Another metric also brings its own names. */
  handleMetricChange: (metricKey: MetricKey) =>
    onChange(detail.id, { metricKey, labelEn: METRICS[metricKey].en, labelKa: METRICS[metricKey].ka }),
  handleNameEnChange: (event: ChangeEvent<HTMLInputElement>) =>
    onChange(detail.id, { labelEn: event.target.value }, `detail:${detail.id}:labelEn`),
  handleNameKaChange: (event: ChangeEvent<HTMLInputElement>) =>
    onChange(detail.id, { labelKa: event.target.value }, `detail:${detail.id}:labelKa`),
  handleRemove: () => onRemove(detail.id),
})
