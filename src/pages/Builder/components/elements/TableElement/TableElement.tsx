import { Icon } from '@/components/Icon/Icon'
import { IconButton } from '@/components/IconButton/IconButton'
import { EditDetailPopover } from '@/pages/Builder/components/elements/EditDetailPopover/EditDetailPopover'
import { EditPopover } from '@/pages/Builder/components/elements/EditPopover/EditPopover'
import { GroupBySelect } from '@/pages/Builder/components/elements/GroupBySelect/GroupBySelect'
import { AddRowPopover } from '@/pages/Builder/components/elements/TableElement/components/AddRowPopover/AddRowPopover'
import { ColumnHeader } from '@/pages/Builder/components/elements/TableElement/components/ColumnHeader/ColumnHeader'
import { useTableElement } from '@/pages/Builder/components/elements/TableElement/useTableElement'
import { ADD_BUTTON, TABLE_CELL, TABLE_HEAD } from '@/pages/Builder/components/elements/TableElement/const'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { cn } from '@/utils/cn'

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
          <span className="text-[13px] text-gray-700">Split by {groupLabel.toLowerCase()}</span>
          <IconButton
            icon="moreVertical"
            label="Edit table"
            variant="plain"
            size={28}
            iconSize={16}
            aria-haspopup="dialog"
            aria-expanded={rowPopover?.kind === 'split'}
            onClick={table.toggleSplit}
          />
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full border-separate border-spacing-0 text-[13px]">
          <thead>
            <tr>
              <th scope="col" className={cn(TABLE_HEAD, 'text-left')}>
                {groupLabel}
              </th>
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
              {isEdit && <td className={cn(TABLE_HEAD, 'w-9 p-1')} />}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="group">
                <th scope="row" className={cn(TABLE_CELL, 'min-w-32 text-left font-semibold wrap-anywhere')}>
                  {row.label}
                </th>
                {row.cells.map((cell) => (
                  <td key={cell.columnId} className={cn(TABLE_CELL, 'text-right')}>
                    {cell.value}
                  </td>
                ))}
                {isEdit && (
                  <td className={cn(TABLE_CELL, 'w-9 p-1')}>
                    <IconButton
                      icon="close"
                      label={`Remove row: ${row.label}`}
                      variant="plain"
                      size={28}
                      iconSize={12}
                      onClick={() => table.removeRow(row.label)}
                    />
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {rows.length === 0 && <span className="text-[13px] text-gray-500">No data.</span>}
      {isEdit && (
        <div role="group" aria-label="Add to table" className="flex gap-2">
          <button type="button" onClick={table.addColumn} className={ADD_BUTTON}>
            <Icon name="plus" size={16} />
            Add column
          </button>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={rowPopover?.kind === 'addRow'}
            onClick={table.toggleAddRow}
            className={ADD_BUTTON}
          >
            <Icon name="plus" size={16} />
            Add row
          </button>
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
