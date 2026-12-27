import type { ChangeEvent } from 'react'
import type { MetricSelectProps } from '@/pages/Builder/components/elements/MetricSelect/types'
import { hasMetric } from '@/pages/Builder/components/elements/utils'
import { METRIC_OPTIONS } from '@/pages/Builder/sampleData/const'
import { isMetricKey } from '@/pages/Builder/utils'

export const useMetricSelect = ({ groupBy, platforms, allowedMetrics, needsData = true, onChange }: MetricSelectProps) => ({
  options: METRIC_OPTIONS.filter(
    ({ id }) => !allowedMetrics || (isMetricKey(id) && allowedMetrics.includes(id)),
  ).map((option) => ({
    ...option,
    disabled: needsData && isMetricKey(option.id) && !hasMetric(groupBy, option.id, platforms),
  })),
  handleChange: ({ target }: ChangeEvent<HTMLSelectElement>) => {
    if (isMetricKey(target.value)) onChange(target.value)
  },
})
