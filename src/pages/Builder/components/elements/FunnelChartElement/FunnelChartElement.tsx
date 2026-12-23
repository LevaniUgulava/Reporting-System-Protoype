import { ChartFrame } from '@/pages/Builder/components/elements/ChartFrame/ChartFrame'
import { FUNNEL_STAGES } from '@/pages/Builder/components/elements/FunnelChartElement/const'
import { useChart } from '@/pages/Builder/components/elements/hooks/useChart'
import type { ElementProps } from '@/pages/Builder/components/elements/types'

/** One bar per stage with its volume and the share that came from the stage before. */
export const FunnelChartElement = (props: ElementProps) => {
  const { groups, caption, settings } = useChart(props)

  return (
    <ChartFrame caption={caption} isEmpty={groups.length === 0} isEdit={props.isEdit ?? false} settings={settings} groupByOptions={FUNNEL_STAGES} canChangeMetric={false}>
      {groups.map((group) => (
        <div key={group.label} className="flex items-center gap-2 text-[13px]">
          <span className="flex-[0_0_92px]">{group.label}</span>
          <span className="h-5 min-w-0 flex-auto overflow-hidden rounded-[5px] bg-gray-100">
            <span className="block h-full bg-black transition-[width]" style={{ width: group.size }} />
          </span>
          <span className="flex-[0_0_66px] text-right font-bold text-black">{group.value}</span>
          <span className="flex-[0_0_44px] text-right text-gray-600">{group.stepRate}</span>
        </div>
      ))}
      <span className="text-xs text-gray-600">% of the previous stage</span>
    </ChartFrame>
  )
}
