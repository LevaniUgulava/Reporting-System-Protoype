import type { ComponentProps } from 'react'
import { ChartTooltipContent } from '@/components/ui/chart'

/** The shadcn tooltip with values formatted like in the rest of the report (e.g. "12,400 GEL"). */
export const ChartValueTooltip = (props: ComponentProps<typeof ChartTooltipContent>) => (
  <ChartTooltipContent
    {...props}
    formatter={(value, name, item) => (
      <>
        <span aria-hidden="true" className="size-2.5 shrink-0 rounded-[2px]" style={{ backgroundColor: item.color }} />
        <span className="text-muted-foreground">{name}</span>
        <span className="ml-auto pl-2 font-medium text-foreground tabular-nums">
          {item.payload?.texts?.[String(item.dataKey)] ?? value}
        </span>
      </>
    )}
  />
)
