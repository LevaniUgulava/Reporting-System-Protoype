import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip } from '@/components/ui/chart'
import { ChartFrame } from '@/pages/Builder/components/elements/ChartFrame/ChartFrame'
import { ChartValueTooltip } from '@/pages/Builder/components/elements/ChartValueTooltip/ChartValueTooltip'
import { COLOR_SPLITS } from '@/pages/Builder/components/elements/GroupBySelect/const'
import { TIME_SPLITS } from '@/pages/Builder/components/elements/LineChartElement/const'
import { useLineChartElement } from '@/pages/Builder/components/elements/LineChartElement/useLineChartElement'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { cn } from '@/utils/cn'

/** Metrics over time, one chart under the other on the same days, or one metric with a line per part (e.g. per channel). */
export const LineChartElement = (props: ElementProps) => {
  const { charts, hasLegend, syncId, caption, settings } = useLineChartElement(props)

  return (
    <ChartFrame
      caption={caption}
      isEmpty={charts.length === 0}
      isEdit={props.isEdit ?? false}
      settings={settings}
      groupByOptions={TIME_SPLITS}
      splitBy={{ label: 'Color by', options: COLOR_SPLITS }}
      metrics="many"
    >
      {charts.map((chart) => (
        <div key={chart.id} className="flex flex-col gap-1">
          <span className="text-[13px] font-semibold">{chart.name}</span>
          <ChartContainer config={chart.config} className={cn('aspect-auto w-full', hasLegend ? 'h-48' : 'h-32')}>
            <LineChart data={chart.points} syncId={syncId} margin={{ top: 6, right: 8, bottom: 0, left: 0 }}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="label" tickLine={false} axisLine={false} minTickGap={28} height={22} />
              <YAxis width={40} tickLine={false} axisLine={false} tickCount={3} tickFormatter={chart.formatTick} />
              <ChartTooltip content={<ChartValueTooltip />} />
              {hasLegend && <ChartLegend itemSorter={null} content={<ChartLegendContent className="flex-wrap gap-x-4 gap-y-1" />} />}
              {chart.series.map((series) => (
                <Line
                  key={series.key}
                  dataKey={`values.${series.key}`}
                  name={series.label}
                  type="linear"
                  stroke={series.color}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4 }}
                />
              ))}
            </LineChart>
          </ChartContainer>
        </div>
      ))}
    </ChartFrame>
  )
}
