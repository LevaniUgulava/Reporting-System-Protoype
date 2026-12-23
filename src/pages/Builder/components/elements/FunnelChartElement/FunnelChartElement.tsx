import { ChartFrame } from '@/pages/Builder/components/elements/ChartFrame/ChartFrame'
import { FUNNEL_STAGES } from '@/pages/Builder/components/elements/FunnelChartElement/const'
import { GroupBars } from '@/pages/Builder/components/elements/GroupBars/GroupBars'
import { useChart } from '@/pages/Builder/components/elements/hooks/useChart'
import type { ElementProps } from '@/pages/Builder/components/elements/types'

/** One bar per stage with its volume and the share that came from the stage before. */
export const FunnelChartElement = (props: ElementProps) => {
  const { groups, metricName, caption, settings } = useChart(props)

  return (
    <ChartFrame
      caption={caption}
      isEmpty={groups.length === 0}
      isEdit={props.isEdit ?? false}
      settings={settings}
      groupByOptions={FUNNEL_STAGES}
      metrics="fixed"
    >
      <GroupBars groups={groups} metricName={metricName} />
      <span className="text-xs text-muted-foreground">% of the previous stage</span>
    </ChartFrame>
  )
}
