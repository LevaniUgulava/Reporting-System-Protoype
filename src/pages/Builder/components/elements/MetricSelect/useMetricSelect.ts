import type { ChangeEvent } from 'react'
import type { MetricSelectProps } from '@/pages/Builder/components/elements/MetricSelect/types'
import { hasMetric } from '@/pages/Builder/components/elements/utils'
import { METRIC_OPTIONS } from '@/pages/Builder/sampleData/const'
import { isMetricKey } from '@/pages/Builder/utils'

export const useMetricSelect = ({ groupBy, onChange }: MetricSelectProps) => ({
  options: METRIC_OPTIONS.map((option) => ({
    ...option,
    disabled: option.disabled || (isMetricKey(option.id) && !hasMetric(groupBy, option.id)),
  })),
  handleChange: ({ target }: ChangeEvent<HTMLSelectElement>) => {
    if (isMetricKey(target.value)) onChange(target.value)
  },
})
