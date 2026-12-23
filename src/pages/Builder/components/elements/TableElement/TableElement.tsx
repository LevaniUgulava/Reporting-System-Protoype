import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { TABLE_CELL, TABLE_HEAD } from '@/pages/Builder/components/elements/TableElement/const'
import { useTableElement } from '@/pages/Builder/components/elements/TableElement/useTableElement'
import { cn } from '@/utils/cn'

export const TableElement = ({ template }: ElementProps) => {
  const { columns, rows } = useTableElement(template)

  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full border-separate border-spacing-0 text-[13px]">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.label} scope="col" className={cn(TABLE_HEAD, column.alignClass)}>
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key} className="group">
              <th scope="row" className={cn(TABLE_CELL, 'text-left font-semibold break-all')}>
                {row.header}
              </th>
              {row.cells.map((cell) => (
                <td key={cell.key} className={cn(TABLE_CELL, cell.alignClass)}>
                  {cell.value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
