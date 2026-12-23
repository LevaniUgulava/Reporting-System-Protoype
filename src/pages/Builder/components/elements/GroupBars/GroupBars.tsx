import { Bar, BarChart, LabelList, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartTooltip } from '@/components/ui/chart'
import { ChartValueTooltip } from '@/pages/Builder/components/elements/ChartValueTooltip/ChartValueTooltip'
import { BAR_ROW_HEIGHT, ONE_SERIES } from '@/pages/Builder/components/elements/GroupBars/const'
import type { GroupBarsProps } from '@/pages/Builder/components/elements/GroupBars/types'

/** One horizontal bar per group with its value at the end. Used by the bar chart and the funnel. */
export const GroupBars = ({ groups, metricName }: GroupBarsProps) => (
  <ChartContainer config={ONE_SERIES} className="aspect-auto w-full" style={{ height: groups.length * BAR_ROW_HEIGHT }}>
    <BarChart data={groups} layout="vertical" margin={{ top: 0, right: 88, bottom: 0, left: 0 }}>
      <XAxis type="number" hide domain={[0, 'dataMax']} />
      <YAxis type="category" dataKey="label" width={92} tickLine={false} axisLine={false} interval={0} />
      <ChartTooltip content={<ChartValueTooltip />} />
      <Bar dataKey="value" name={metricName} fill="var(--color-value)" radius={[0, 4, 4, 0]} barSize={18} minPointSize={2}>
        <LabelList dataKey="valueLabel" position="right" offset={8} className="fill-foreground" />
      </Bar>
    </BarChart>
  </ChartContainer>
)
