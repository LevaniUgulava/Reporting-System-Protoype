import { Bar, BarChart, LabelList, XAxis } from 'recharts'
import { ChartContainer, ChartTooltip } from '@/components/ui/chart'
import { ChartFrame } from '@/pages/Builder/components/elements/ChartFrame/ChartFrame'
import { ChartValueTooltip } from '@/pages/Builder/components/elements/ChartValueTooltip/ChartValueTooltip'
import { useColumnChartElement } from '@/pages/Builder/components/elements/ColumnChartElement/useColumnChartElement'
import { ONE_SERIES } from '@/pages/Builder/components/elements/GroupBars/const'
import type { ElementProps } from '@/pages/Builder/components/elements/types'

/** One metric, one column per group. Best for months. */
export const ColumnChartElement = (props: ElementProps) => {
  const { columns, hasLabels, metricName, caption, settings } = useColumnChartElement(props)

  return (
    <ChartFrame caption={caption} isEmpty={columns.length === 0} isEdit={props.isEdit ?? false} settings={settings}>
      <ChartContainer config={ONE_SERIES} className="aspect-auto h-44 w-full text-[10px] @2xl:text-xs">
        <BarChart data={columns} margin={{ top: 18, right: 0, bottom: 0, left: 0 }}>
          <XAxis dataKey="label" tickLine={false} interval={hasLabels ? 0 : 'preserveStartEnd'} height={22} />
          <ChartTooltip content={<ChartValueTooltip />} />
          <Bar dataKey="value" name={metricName} fill="var(--color-value)" radius={[4, 4, 0, 0]} maxBarSize={24}>
            {hasLabels && <LabelList dataKey="valueLabel" position="top" offset={6} className="fill-foreground" />}
          </Bar>
        </BarChart>
      </ChartContainer>
    </ChartFrame>
  )
}
