import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartTooltip } from '@/components/ui/chart'
import { ChartFrame } from '@/pages/Builder/components/elements/ChartFrame/ChartFrame'
import { ChartValueTooltip } from '@/pages/Builder/components/elements/ChartValueTooltip/ChartValueTooltip'
import { TIME_SPLITS } from '@/pages/Builder/components/elements/LineChartElement/const'
import { useLineChartElement } from '@/pages/Builder/components/elements/LineChartElement/useLineChartElement'
import type { ElementProps } from '@/pages/Builder/components/elements/types'

/** Metrics over time, one line chart under the other, on the same days. */
export const LineChartElement = (props: ElementProps) => {
  const { lines, syncId, caption, settings } = useLineChartElement(props)

  return (
    <ChartFrame
      caption={caption}
      isEmpty={lines.length === 0}
      isEdit={props.isEdit ?? false}
      settings={settings}
      groupByOptions={TIME_SPLITS}
      metrics="many"
    >
      {lines.map((line) => (
        <div key={line.id} className="flex flex-col gap-1">
          <span className="text-[13px] font-semibold">{line.name}</span>
          <ChartContainer config={line.config} className="aspect-auto h-32 w-full">
            <LineChart data={line.points} syncId={syncId} margin={{ top: 6, right: 8, bottom: 0, left: 0 }}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="label" tickLine={false} axisLine={false} minTickGap={28} height={22} />
              <YAxis width={40} tickLine={false} axisLine={false} tickCount={3} tickFormatter={line.formatTick} />
              <ChartTooltip content={<ChartValueTooltip />} />
              <Line
                dataKey="value"
                name={line.name}
                type="linear"
                stroke="var(--color-value)"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
            </LineChart>
          </ChartContainer>
        </div>
      ))}
    </ChartFrame>
  )
}
