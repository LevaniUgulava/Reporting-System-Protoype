import { ChartFrame } from '@/pages/Builder/components/elements/ChartFrame/ChartFrame'
import { useChart } from '@/pages/Builder/components/elements/hooks/useChart'
import type { ElementProps } from '@/pages/Builder/components/elements/types'

/** One metric, one column per group. Best for months. */
export const ColumnChartElement = (props: ElementProps) => {
  const { groups, caption, settings } = useChart(props)

  return (
    <ChartFrame caption={caption} isEmpty={groups.length === 0} isEdit={props.isEdit ?? false} settings={settings}>
      <ul className="m-0 flex list-none items-end gap-1 p-0 @2xl:gap-2.5">
        {groups.map((group) => (
          <li
            key={group.label}
            title={`${group.label}: ${group.value}`}
            className="flex min-w-0 flex-1 flex-col items-center gap-1 text-[10px] text-gray-700 @2xl:text-xs"
          >
            <span>{group.shortValue}</span>
            <span aria-hidden="true" className="flex h-32 w-full items-end border-b border-gray-300">
              <span className="block w-full rounded-t bg-black transition-[height]" style={{ height: group.size }} />
            </span>
            <span className="w-full truncate text-center">{group.label}</span>
          </li>
        ))}
      </ul>
    </ChartFrame>
  )
}
