import { TableHead } from '@/components/ui/table'
import { MoreButton } from '@/pages/Builder/components/elements/MoreButton/MoreButton'
import { TABLE_HEAD } from '@/pages/Builder/components/elements/TableElement/const'
import type { ColumnHeaderProps } from '@/pages/Builder/components/elements/TableElement/components/ColumnHeader/types'
import { useColumnHeader } from '@/pages/Builder/components/elements/TableElement/components/ColumnHeader/useColumnHeader'
import { cn } from '@/utils/cn'

/** Header of one metric column. In edit mode: drag it to move the column, ⋮ opens its settings. */
export const ColumnHeader = (props: ColumnHeaderProps) => {
  const { column, isEdit } = props
  const { handleToggle, dragHandlers } = useColumnHeader(props)

  if (!isEdit) {
    return (
      <TableHead scope="col" className={cn(TABLE_HEAD, 'text-right')}>
        {column.label}
      </TableHead>
    )
  }

  return (
    <TableHead
      scope="col"
      draggable
      {...dragHandlers}
      className={cn(
        TABLE_HEAD,
        'cursor-grab py-1 pr-1 text-right',
        column.isEditing && 'bg-red-tint text-red-dark',
        column.isDragging && 'opacity-55',
      )}
    >
      <span className="flex items-center justify-end gap-0.5">
        {column.label}
        <MoreButton label={`Edit column: ${column.label}`} isOpen={column.isEditing} onClick={handleToggle} />
      </span>
    </TableHead>
  )
}
