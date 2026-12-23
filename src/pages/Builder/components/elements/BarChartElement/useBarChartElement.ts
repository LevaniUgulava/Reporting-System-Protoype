import { useBarChartSettings } from '@/pages/Builder/components/elements/BarChartElement/hooks/useBarChartSettings'
import { useBars } from '@/pages/Builder/components/elements/BarChartElement/hooks/useBars'
import type { ElementProps } from '@/pages/Builder/components/elements/types'

export const useBarChartElement = (props: ElementProps) => ({
  ...useBars(props.element),
  settings: useBarChartSettings(props),
})
