import type { ElementTemplate } from '@/pages/Builder/types'
import { DEFAULT_TABLE, TABLE_SAMPLES } from '@/pages/Builder/components/elements/TableElement/const'

export const useTableElement = (element: ElementTemplate) => {
  const { columns, rows } = TABLE_SAMPLES[element.key] ?? DEFAULT_TABLE

  return {
    columns: columns.map((column) => ({ ...column, alignClass: column.align === 'right' ? 'text-right' : 'text-left' })),
    rows: rows.map((cells) => ({
      key: cells[0],
      header: cells[0],
      cells: cells.slice(1).map((value, index) => ({
        key: `${cells[0]}-${index}`,
        value,
        alignClass: columns[index + 1]?.align === 'right' ? 'text-right' : 'text-left',
      })),
    })),
  }
}
