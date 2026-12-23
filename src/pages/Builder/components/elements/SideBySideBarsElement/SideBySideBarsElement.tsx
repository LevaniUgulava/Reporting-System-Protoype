import { Bar, BarChart, LabelList, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip } from '@/components/ui/chart'
import { ChartFrame } from '@/pages/Builder/components/elements/ChartFrame/ChartFrame'
import { ChartValueTooltip } from '@/pages/Builder/components/elements/ChartValueTooltip/ChartValueTooltip'
import { COMPARISON } from '@/pages/Builder/components/elements/SideBySideBarsElement/const'
import { useSideBySideBarsElement } from '@/pages/Builder/components/elements/SideBySideBarsElement/useSideBySideBarsElement'
import type { ElementProps } from '@/pages/Builder/components/elements/types'

/** What the ads brought next to the business total. The two are never added. */
export const SideBySideBarsElement = (props: ElementProps) => {
  const { rows, settings } = useSideBySideBarsElement(props)

  return (
    <ChartFrame
      caption="Our ads and the business total"
      isEmpty={rows.length === 0}
      isEdit={props.isEdit ?? false}
      settings={settings}
      groupByOptions={[]}
      metrics="many"
    >
      <ChartContainer config={COMPARISON} className="aspect-auto w-full" style={{ height: rows.length * 58 + 36 }}>
        <BarChart data={rows} layout="vertical" barGap={2} margin={{ top: 0, right: 88, bottom: 0, left: 0 }}>
          <XAxis type="number" hide domain={[0, 100]} />
          <YAxis type="category" dataKey="label" width={88} tickLine={false} axisLine={false} interval={0} />
          <ChartTooltip content={<ChartValueTooltip />} />
          <ChartLegend itemSorter={null} content={<ChartLegendContent />} />
          <Bar dataKey="ads" name="From our ads" fill="var(--color-ads)" radius={[0, 4, 4, 0]} barSize={16}>
            <LabelList dataKey="texts.ads" position="right" offset={8} className="fill-foreground" />
          </Bar>
          <Bar dataKey="total" name="Business total" fill="var(--color-total)" radius={[0, 4, 4, 0]} barSize={16}>
            <LabelList dataKey="texts.total" position="right" offset={8} className="fill-foreground" />
          </Bar>
        </BarChart>
      </ChartContainer>
      <span className="text-xs text-muted-foreground">Each outcome has its own scale. The two numbers are never added.</span>
    </ChartFrame>
  )
}
