import { useChartGroups } from '@/pages/Builder/components/elements/hooks/useChartGroups'
import { useChartSettings } from '@/pages/Builder/components/elements/hooks/useChartSettings'
import type { ElementProps } from '@/pages/Builder/components/elements/types'

/** Everything a chart with one metric needs: bar chart, column chart and funnel. */
export const useChart = (props: ElementProps) => ({
  ...useChartGroups(props.element),
  settings: useChartSettings(props),
})
