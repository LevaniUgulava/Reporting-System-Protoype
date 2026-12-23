import { Bar, BarChart, LabelList, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip } from '@/components/ui/chart'
import { ChartFrame } from '@/pages/Builder/components/elements/ChartFrame/ChartFrame'
import { ChartValueTooltip } from '@/pages/Builder/components/elements/ChartValueTooltip/ChartValueTooltip'
import { SHARE_SPLITS } from '@/pages/Builder/components/elements/StackedBarElement/const'
import { useStackedBarElement } from '@/pages/Builder/components/elements/StackedBarElement/useStackedBarElement'
import type { ElementProps } from '@/pages/Builder/components/elements/types'

/** Shares of a whole: one 100% bar per metric. */
export const StackedBarElement = (props: ElementProps) => {
  const { rows, segments, config, caption, settings } = useStackedBarElement(props)

  return (
    <ChartFrame
      caption={caption}
      isEmpty={rows.length === 0}
      isEdit={props.isEdit ?? false}
      settings={settings}
      groupByOptions={SHARE_SPLITS}
      metrics="many"
    >
      <ChartContainer config={config} className="aspect-auto w-full" style={{ height: rows.length * 40 + 36 }}>
        <BarChart data={rows} layout="vertical" margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
          <XAxis type="number" hide domain={[0, 100]} />
          <YAxis type="category" dataKey="label" width={84} tickLine={false} axisLine={false} interval={0} />
          <ChartTooltip content={<ChartValueTooltip />} />
          <ChartLegend itemSorter={null} content={<ChartLegendContent className="flex-wrap gap-x-4 gap-y-1" />} />
          {segments.map((segment) => (
            <Bar
              key={segment.key}
              dataKey={`shares.${segment.key}`}
              name={segment.label}
              stackId="share"
              fill={segment.color}
              stroke="var(--color-card)"
              strokeWidth={2}
              radius={4}
              barSize={26}
            >
              <LabelList
                dataKey={`shareLabels.${segment.key}`}
                position="insideLeft"
                offset={8}
                fill={segment.textColor}
                className="font-semibold"
              />
            </Bar>
          ))}
        </BarChart>
      </ChartContainer>
    </ChartFrame>
  )
}
