import { Bar, BarChart, LabelList, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip } from '@/components/ui/chart'
import { ChartFrame } from '@/pages/Builder/components/elements/ChartFrame/ChartFrame'
import { ChartValueTooltip } from '@/pages/Builder/components/elements/ChartValueTooltip/ChartValueTooltip'
import { useSideBySideBarsElement } from '@/pages/Builder/components/elements/SideBySideBarsElement/useSideBySideBarsElement'
import type { ElementProps } from '@/pages/Builder/components/elements/types'

/** Bars next to each other: our ads and the business total, or several metrics per group. They are never added. */
export const SideBySideBarsElement = (props: ElementProps) => {
  const { rows, series, config, maxLength, splits, settings, caption, footnote } = useSideBySideBarsElement(props)

  return (
    <ChartFrame
      caption={caption}
      isEmpty={rows.length === 0}
      isEdit={props.isEdit ?? false}
      settings={settings}
      groupByOptions={splits}
      metrics="many"
    >
      <ChartContainer config={config} className="aspect-auto w-full" style={{ height: rows.length * (series.length * 18 + 22) + 36 }}>
        <BarChart data={rows} layout="vertical" barGap={2} margin={{ top: 0, right: 88, bottom: 0, left: 0 }}>
          <XAxis type="number" hide domain={[0, maxLength]} />
          <YAxis type="category" dataKey="label" width={88} tickLine={false} axisLine={false} interval={0} />
          <ChartTooltip content={<ChartValueTooltip />} />
          <ChartLegend itemSorter={null} content={<ChartLegendContent />} />
          {series.map(({ key, name }) => (
            <Bar key={key} dataKey={key} name={name} fill={`var(--color-${key})`} radius={[0, 4, 4, 0]} barSize={16}>
              <LabelList dataKey={`texts.${key}`} position="right" offset={8} className="fill-foreground" />
            </Bar>
          ))}
        </BarChart>
      </ChartContainer>
      {footnote && <span className="text-xs text-muted-foreground">{footnote}</span>}
    </ChartFrame>
  )
}
