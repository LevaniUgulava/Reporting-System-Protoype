import { ChartFrame } from '@/pages/Builder/components/elements/ChartFrame/ChartFrame'
import { useChart } from '@/pages/Builder/components/elements/hooks/useChart'
import type { ElementProps } from '@/pages/Builder/components/elements/types'

/** One metric, one horizontal bar per group. */
export const BarChartElement = (props: ElementProps) => {
  const { groups, caption, settings } = useChart(props)

  return (
    <ChartFrame caption={caption} isEmpty={groups.length === 0} isEdit={props.isEdit ?? false} settings={settings}>
      {groups.map((group) => (
        <div key={group.label} className="flex items-center gap-2.5 text-[13px]">
          <span className="flex-[0_0_110px] truncate">{group.label}</span>
          <span className="h-2.5 flex-auto overflow-hidden rounded-[5px] bg-gray-100">
            <span className="block h-full bg-black transition-[width]" style={{ width: group.size }} />
          </span>
          <span className="flex-[0_0_84px] text-right">{group.value}</span>
        </div>
      ))}
    </ChartFrame>
  )
}
