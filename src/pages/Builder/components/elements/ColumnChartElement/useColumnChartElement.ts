import { MAX_LABELED_COLUMNS } from '@/pages/Builder/components/elements/ColumnChartElement/const'
import { useChart } from '@/pages/Builder/components/elements/hooks/useChart'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { formatShortValue } from '@/pages/Builder/components/elements/utils'

export const useColumnChartElement = (props: ElementProps) => {
  const chart = useChart(props)
  const metricKey = props.element.details.at(0)?.metricKey

  return {
    ...chart,
    /** Short values, e.g. "12.4K": the columns are narrow. */
    columns: chart.groups.map((group) => ({
      ...group,
      valueLabel: metricKey ? formatShortValue(group.value, metricKey) : '',
    })),
    hasLabels: chart.groups.length <= MAX_LABELED_COLUMNS,
  }
}
