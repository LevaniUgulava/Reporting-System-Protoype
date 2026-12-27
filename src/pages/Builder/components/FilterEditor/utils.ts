import { OPERATOR_LABELS } from '@/pages/Builder/components/FilterEditor/const'
import { getFilterOptions } from '@/pages/Builder/sampleData/utils'
import type { DataFilter } from '@/pages/Builder/types'

/** The filters as the client reads them, e.g. "Only Batumi". A filter without values does nothing, so it is left out. */
export const getFilterTexts = (filters: DataFilter[]) =>
  filters
    .filter((filter) => filter.values.length > 0)
    .map(({ field, operator, values }) => {
      const labels = getFilterOptions(field).flatMap(({ value, label }) => (values.includes(value) ? [label] : []))
      return `${OPERATOR_LABELS[operator]} ${labels.join(', ')}`
    })
