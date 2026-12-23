import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ChartFrame } from '@/pages/Builder/components/elements/ChartFrame/ChartFrame'
import { useHeatMapElement } from '@/pages/Builder/components/elements/HeatMapElement/useHeatMapElement'
import type { ElementProps } from '@/pages/Builder/components/elements/types'

/** Age by gender: the stronger the color, the higher the number. shadcn has no heat map, so this is its table with colored cells. */
export const HeatMapElement = (props: ElementProps) => {
  const { rows, genders, caption, isEmpty, scaleColor, settings } = useHeatMapElement(props)

  return (
    <ChartFrame caption={caption} isEmpty={isEmpty} isEdit={props.isEdit ?? false} settings={settings} groupByOptions={[]}>
      <Table className="table-fixed border-separate border-spacing-0.5 text-[13px]">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead scope="col" className="h-8 w-16 text-xs text-muted-foreground">
              Age
            </TableHead>
            {genders.map((gender) => (
              <TableHead key={gender} scope="col" className="h-8 text-center text-xs text-muted-foreground">
                {gender}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.age} className="hover:bg-transparent">
              <TableHead scope="row" className="text-xs text-muted-foreground">
                {row.age}
              </TableHead>
              {row.cells.map((cell) => (
                <TableCell
                  key={cell.gender}
                  className="rounded-md text-center font-semibold text-ink tabular-nums"
                  style={{ backgroundColor: cell.color }}
                >
                  {cell.text}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div aria-hidden="true" className="flex items-center justify-end gap-2 text-xs text-muted-foreground">
        Low
        <span className="h-2 w-24 rounded-full" style={{ background: scaleColor }} />
        High
      </div>
    </ChartFrame>
  )
}
