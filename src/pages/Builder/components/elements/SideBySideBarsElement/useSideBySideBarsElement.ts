import type { ChartRow } from '@/pages/Builder/components/elements/hooks/types'
import { useChartSettings } from '@/pages/Builder/components/elements/hooks/useChartSettings'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { formatMetricValue, toOneLine } from '@/pages/Builder/components/elements/utils'
import { BUSINESS_TOTALS } from '@/pages/Builder/sampleData/const'
import { getTotalValues } from '@/pages/Builder/sampleData/utils'
import { isMetricKey } from '@/pages/Builder/utils'

/** The outcomes the client's own data has. */
const OUTCOMES = Object.keys(BUSINESS_TOTALS).filter(isMetricKey)

/** Two bars per outcome. Lengths are percent of the business total, because the outcomes have different units. */
export const useSideBySideBarsElement = (props: ElementProps) => {
  const { details, platforms } = props.element
  const values = getTotalValues(platforms)

  return {
    settings: useChartSettings(props, OUTCOMES),
    rows: details.flatMap(({ metricKey, labelEn }): (ChartRow & { ads: number; total: number })[] => {
      const ads = values[metricKey]
      const total = BUSINESS_TOTALS[metricKey]
      if (typeof ads !== 'number' || !total) return []
      const texts = { ads: toOneLine(formatMetricValue(ads, metricKey)), total: toOneLine(formatMetricValue(total, metricKey)) }
      return [{ label: labelEn, ads: (ads / total) * 100, total: 100, texts }]
    }),
  }
}
