import { useChartSettings } from '@/pages/Builder/components/elements/hooks/useChartSettings'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { formatMetricValue, getGroups } from '@/pages/Builder/components/elements/utils'
import { AGES, GENDERS, getSegmentLabel } from '@/pages/Builder/sampleData/const'

/** Cell color: one hue, from light (low) to full (high). */
const getCellColor = (share: number) => `color-mix(in oklab, var(--color-chart-2) ${Math.round(6 + share * 94)}%, var(--color-white))`

/** One metric in an age by gender grid. */
export const useHeatMapElement = (props: ElementProps) => {
  const { details, platforms } = props.element
  const detail = details.at(0)
  const metricKey = detail?.metricKey ?? 'orders'

  const values = new Map(getGroups('segment', platforms).map((group) => [group.label, group.values[metricKey]]))
  const numbers = [...values.values()].filter((value) => typeof value === 'number')
  const max = Math.max(...numbers)

  return {
    settings: useChartSettings(props),
    isEmpty: numbers.length === 0,
    caption: `${detail?.labelEn ?? ''} by age and gender`,
    genders: GENDERS,
    rows: AGES.map((age) => ({
      age,
      cells: GENDERS.map((gender) => {
        const value = values.get(getSegmentLabel(gender, age))
        return {
          gender,
          text: formatMetricValue(value, metricKey),
          color: typeof value === 'number' && max > 0 ? getCellColor(value / max) : undefined,
        }
      }),
    })),
    scaleColor: `linear-gradient(to right, ${getCellColor(0)}, ${getCellColor(1)})`,
  }
}
