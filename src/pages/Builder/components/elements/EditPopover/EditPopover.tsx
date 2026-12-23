import { createPortal } from 'react-dom'
import { POPOVER_WIDTH } from '@/pages/Builder/components/elements/EditPopover/const'
import type { EditPopoverProps } from '@/pages/Builder/components/elements/EditPopover/types'
import { useEditPopover } from '@/pages/Builder/components/elements/EditPopover/useEditPopover'

/** Small box under what is being edited, opened with ⋮. Rendered in <body>, so the preview frame can't cut it off. */
export const EditPopover = (props: EditPopoverProps) => {
  const { popoverRef } = useEditPopover(props)

  return createPortal(
    <div
      ref={popoverRef}
      role="dialog"
      aria-label={props.label}
      style={{ width: POPOVER_WIDTH }}
      className="fixed z-50 flex max-h-[calc(100vh-12px)] flex-col overflow-y-auto gap-2.5 rounded-[14px] border border-border bg-white p-3 shadow-lg"
    >
      {props.children}
    </div>,
    document.body,
  )
}
