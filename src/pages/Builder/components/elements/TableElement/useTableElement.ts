import { DEFAULT_TABLE, TABLE_SAMPLES } from '@/pages/Builder/sampleData/const'
import type { ElementTemplate } from '@/pages/Builder/types'

export const useTableElement = (template: ElementTemplate) => {
  const { columns, rows } = TABLE_SAMPLES[template.key] ?? DEFAULT_TABLE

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
