import { Plus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { EditDetailPopover } from '@/pages/Builder/components/elements/EditDetailPopover/EditDetailPopover'
import { EditPopover } from '@/pages/Builder/components/elements/EditPopover/EditPopover'
import { GroupBySelect } from '@/pages/Builder/components/elements/GroupBySelect/GroupBySelect'
import { MoreButton } from '@/pages/Builder/components/elements/MoreButton/MoreButton'
import { AddRowPopover } from '@/pages/Builder/components/elements/TableElement/components/AddRowPopover/AddRowPopover'
import { ColumnHeader } from '@/pages/Builder/components/elements/TableElement/components/ColumnHeader/ColumnHeader'
import { useTableElement } from '@/pages/Builder/components/elements/TableElement/useTableElement'
import { TABLE_HEAD } from '@/pages/Builder/components/elements/TableElement/const'
import type { ElementProps } from '@/pages/Builder/components/elements/types'

/**
 * One column per metric, one row per group. In edit mode: ⋮ on a column edits it, × on a row removes it,
 * the table's ⋮ sets "Split by", and columns and rows are added below the table.
 */
export const TableElement = (props: ElementProps) => {
  const { isEdit = false } = props
  const table = useTableElement(props)
  const { columns, rows, groupBy, groupLabel, columnPopover, rowPopover, closePopover } = table

  return (
    <div role="group" aria-label={`Table by ${groupLabel.toLowerCase()}`} className="flex flex-col gap-2">
      {isEdit && (
        <div className="flex min-h-7 items-center justify-between gap-2">
          <span className="text-[13px] text-muted-foreground">Split by {groupLabel.toLowerCase()}</span>
          <MoreButton label="Edit table" isOpen={rowPopover?.kind === 'split'} onClick={table.toggleSplit} />
        </div>
      )}

      <div className="overflow-hidden rounded-lg border">
        <Table className="text-[13px] [&_:is(th,td)]:px-1.5 @2xl:[&_:is(th,td)]:px-2">
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead scope="col" className={TABLE_HEAD}>
                {groupLabel}
              </TableHead>
              {columns.map((column) => (
                <ColumnHeader
                  key={column.id}
                  column={column}
                  isEdit={isEdit}
                  onToggle={table.toggle}
                  onDragStart={table.startDrag}
                  onDragOver={table.dragOver}
                  onDragEnd={table.endDrag}
                />
              ))}
              {isEdit && <TableCell className="w-9 p-1" />}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.label}>
                <TableHead scope="row" className="min-w-26 py-2 font-semibold wrap-anywhere whitespace-normal">
                  {row.label}
                </TableHead>
                {row.cells.map((cell) => (
                  <TableCell key={cell.columnId} className="text-right whitespace-normal tabular-nums">
                    {cell.value}
                  </TableCell>
                ))}
                {isEdit && (
                  <TableCell className="w-9 p-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Remove row: ${row.label}`}
                      onClick={() => table.removeRow(row.label)}
                      className="size-7 text-muted-foreground"
                    >
                      <X />
                    </Button>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {rows.length === 0 && <span className="text-[13px] text-muted-foreground">No data.</span>}
      {isEdit && (
        <div role="group" aria-label="Add to table" className="flex gap-2">
          <Button type="button" variant="outline" onClick={table.addColumn} className="flex-1 border-dashed border-input shadow-none">
            <Plus />
            Add column
          </Button>
          <Button
            type="button"
            variant="outline"
            aria-haspopup="dialog"
            aria-expanded={rowPopover?.kind === 'addRow'}
            onClick={table.toggleAddRow}
            className="flex-1 border-dashed border-input shadow-none"
          >
            <Plus />
            Add row
          </Button>
        </div>
      )}

      {columnPopover && <EditDetailPopover key={columnPopover.detail.id} noun="column" {...columnPopover} />}
      {isEdit && rowPopover?.kind === 'split' && (
        <EditPopover label="Edit table" anchor={rowPopover.anchor} onClose={closePopover}>
          <GroupBySelect value={groupBy} onChange={table.changeGroupBy} />
        </EditPopover>
      )}
      {isEdit && rowPopover?.kind === 'addRow' && (
        <AddRowPopover
          groupLabel={groupLabel}
          rows={table.addableRows}
          anchor={rowPopover.anchor}
          onAdd={table.addRow}
          onClose={closePopover}
        />
      )}
    </div>
  )
}
