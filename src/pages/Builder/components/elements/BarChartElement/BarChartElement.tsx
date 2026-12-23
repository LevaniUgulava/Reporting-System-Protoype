import { ChartFrame } from '@/pages/Builder/components/elements/ChartFrame/ChartFrame'
import { GroupBars } from '@/pages/Builder/components/elements/GroupBars/GroupBars'
import { useChart } from '@/pages/Builder/components/elements/hooks/useChart'
import type { ElementProps } from '@/pages/Builder/components/elements/types'

/** One metric, one horizontal bar per group. */
export const BarChartElement = (props: ElementProps) => {
  const { groups, metricName, caption, settings } = useChart(props)

  return (
    <ChartFrame caption={caption} isEmpty={groups.length === 0} isEdit={props.isEdit ?? false} settings={settings}>
      <GroupBars groups={groups} metricName={metricName} />
    </ChartFrame>
  )
}
