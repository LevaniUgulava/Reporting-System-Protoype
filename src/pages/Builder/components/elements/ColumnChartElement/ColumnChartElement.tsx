import { Bar, BarChart, LabelList, XAxis } from 'recharts'
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip } from '@/components/ui/chart'
import { ChartFrame } from '@/pages/Builder/components/elements/ChartFrame/ChartFrame'
import { ChartValueTooltip } from '@/pages/Builder/components/elements/ChartValueTooltip/ChartValueTooltip'
import { useColumnChartElement } from '@/pages/Builder/components/elements/ColumnChartElement/useColumnChartElement'
import { ONE_SERIES } from '@/pages/Builder/components/elements/GroupBars/const'
import { COLOR_SPLITS } from '@/pages/Builder/components/elements/GroupBySelect/const'
import type { ElementProps } from '@/pages/Builder/components/elements/types'

/** One metric, one column per group. Best for months. A second split colors the parts of every column. */
export const ColumnChartElement = (props: ElementProps) => {
  const chart = useColumnChartElement(props)
  const interval = chart.hasLabels ? 0 : 'preserveStartEnd'

  return (
    <ChartFrame
      caption={chart.caption}
      isEmpty={chart.isEmpty}
      isEdit={props.isEdit ?? false}
      settings={chart.settings}
      splitBy={{ label: 'Color by', options: COLOR_SPLITS }}
    >
      {chart.isSplit ? (
        <ChartContainer config={chart.splitConfig} className="aspect-auto h-52 w-full text-[10px] @2xl:text-xs">
          <BarChart data={chart.splitColumns} margin={{ top: 18, right: 0, bottom: 0, left: 0 }}>
            <XAxis dataKey="label" tickLine={false} interval={interval} height={22} />
            <ChartTooltip content={<ChartValueTooltip />} />
            <ChartLegend itemSorter={null} content={<ChartLegendContent className="flex-wrap gap-x-4 gap-y-1" />} />
            {chart.series.map((series, index) => (
              <Bar
                key={series.key}
                dataKey={`values.${series.key}`}
                name={series.label}
                stackId={chart.isStacked ? 'parts' : undefined}
                fill={series.color}
                maxBarSize={24}
              >
                {chart.isStacked && chart.hasLabels && index === chart.series.length - 1 && (
                  <LabelList dataKey="valueLabel" position="top" offset={6} className="fill-foreground" />
                )}
              </Bar>
            ))}
          </BarChart>
        </ChartContainer>
      ) : (
        <ChartContainer config={ONE_SERIES} className="aspect-auto h-44 w-full text-[10px] @2xl:text-xs">
          <BarChart data={chart.columns} margin={{ top: 18, right: 0, bottom: 0, left: 0 }}>
            <XAxis dataKey="label" tickLine={false} interval={interval} height={22} />
            <ChartTooltip content={<ChartValueTooltip />} />
            <Bar dataKey="value" name={chart.metricName} fill="var(--color-value)" radius={[4, 4, 0, 0]} maxBarSize={24}>
              {chart.hasLabels && <LabelList dataKey="valueLabel" position="top" offset={6} className="fill-foreground" />}
            </Bar>
          </BarChart>
        </ChartContainer>
      )}
    </ChartFrame>
  )
}
