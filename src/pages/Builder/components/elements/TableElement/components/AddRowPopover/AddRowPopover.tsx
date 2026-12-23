import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { EditPopover } from '@/pages/Builder/components/elements/EditPopover/EditPopover'
import type { AddRowPopoverProps } from '@/pages/Builder/components/elements/TableElement/components/AddRowPopover/types'

/** Groups that are not in the table yet. Clicking one adds it as a row; its numbers come from the data. */
export const AddRowPopover = ({ groupLabel, rows, anchor, onAdd, onClose }: AddRowPopoverProps) => (
  <EditPopover label="Add row" anchor={anchor} onClose={onClose}>
    <span className="text-[13px] font-bold text-ink">Add row: {groupLabel.toLowerCase()}</span>
    {rows.length === 0 ? (
      <span className="text-[13px] text-gray-700">
        Everything in the data is already in the table. To get other rows, change "Split by" in ⋮.
      </span>
    ) : (
      <ul className="-mx-1 flex max-h-56 list-none flex-col overflow-y-auto p-0">
        {rows.map((row) => (
          <li key={row}>
            <Button
              type="button"
              variant="ghost"
              onClick={() => onAdd(row)}
              className="h-auto min-h-9 w-full justify-start px-2 text-left text-[13px] whitespace-normal"
            >
              <Plus />
              <span className="min-w-0 wrap-anywhere">{row}</span>
            </Button>
          </li>
        ))}
      </ul>
    )}
  </EditPopover>
)
