import { Popover, PopoverAnchor, PopoverContent } from '@/components/ui/popover'
import { POPOVER_GAP } from '@/pages/Builder/components/elements/EditPopover/const'
import type { EditPopoverProps } from '@/pages/Builder/components/elements/EditPopover/types'
import { useEditPopover } from '@/pages/Builder/components/elements/EditPopover/useEditPopover'

/** Small box under what is being edited, opened with ⋮. */
export const EditPopover = (props: EditPopoverProps) => {
  const { virtualRef, handleOpenChange, handleInteractOutside, handleCloseAutoFocus } = useEditPopover(props)

  return (
    <Popover open onOpenChange={handleOpenChange}>
      <PopoverAnchor virtualRef={virtualRef} />
      <PopoverContent
        aria-label={props.label}
        align="end"
        sideOffset={POPOVER_GAP}
        collisionPadding={POPOVER_GAP}
        onInteractOutside={handleInteractOutside}
        onCloseAutoFocus={handleCloseAutoFocus}
        className="flex max-h-(--radix-popover-content-available-height) flex-col gap-2.5 overflow-y-auto p-3"
      >
        {props.children}
      </PopoverContent>
    </Popover>
  )
}
