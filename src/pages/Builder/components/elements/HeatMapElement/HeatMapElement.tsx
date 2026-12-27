import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ChartFrame } from '@/pages/Builder/components/elements/ChartFrame/ChartFrame'
import { HEAT_MAP_SPLITS } from '@/pages/Builder/components/elements/HeatMapElement/const'
import { useHeatMapElement } from '@/pages/Builder/components/elements/HeatMapElement/useHeatMapElement'
import type { ElementProps } from '@/pages/Builder/components/elements/types'

/** A grid, e.g. age by gender: the stronger the color, the higher the number. shadcn has no heat map, so this is its table with colored cells. */
export const HeatMapElement = (props: ElementProps) => {
  const { rows, columns, rowTitle, caption, isEmpty, scaleColor, settings } = useHeatMapElement(props)

  return (
    <ChartFrame
      caption={caption}
      isEmpty={isEmpty}
      isEdit={props.isEdit ?? false}
      settings={settings}
      groupByOptions={HEAT_MAP_SPLITS}
      splitBy={{ groupByLabel: 'Rows', label: 'Columns', options: HEAT_MAP_SPLITS, isRequired: true }}
    >
      <Table className="table-fixed border-separate border-spacing-0.5 text-[13px]">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead scope="col" className="h-8 w-20 text-xs text-muted-foreground">
              {rowTitle}
            </TableHead>
            {columns.map((column) => (
              <TableHead key={column} scope="col" className="h-8 px-0 text-center text-xs text-muted-foreground">
                {column}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.label} className="hover:bg-transparent">
              <TableHead scope="row" className="text-xs text-muted-foreground">
                {row.label}
              </TableHead>
              {row.cells.map((cell) => (
                <TableCell
                  key={cell.column}
                  className="rounded-md px-0 text-center font-semibold text-ink tabular-nums"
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
