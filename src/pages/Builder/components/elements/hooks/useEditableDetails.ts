import { useState } from 'react'
import { useDetails } from '@/pages/Builder/components/elements/hooks/useDetails'
import type { ElementProps } from '@/pages/Builder/components/elements/types'

/** An element's details, plus the ⋮ popover of the one being edited. */
export const useEditableDetails = (props: ElementProps) => {
  const { details, draggingId, updateDetail, removeDetail, addDetail, startDrag, dragOver, endDrag } = useDetails(props)
  /** The detail whose popover is open, and the ⋮ button that opened it. */
  const [open, setOpen] = useState<{ id: string; anchor: HTMLElement } | null>(null)
  const close = () => setOpen(null)

  /** Undefined when the detail was removed or undone while its popover was open. */
  const openDetail = details.find((detail) => detail.id === open?.id)

  return {
    details,
    editingId: open?.id ?? null,
    draggingId,
    /** ⋮ opens the popover; clicking it again closes it. */
    toggle: (id: string, anchor: HTMLElement) => setOpen(open?.id === id ? null : { id, anchor }),
    addDetail,
    startDrag: (id: string) => {
      close()
      startDrag(id)
    },
    dragOver,
    endDrag,
    popover:
      open && openDetail
        ? {
            detail: openDetail,
            groupBy: props.element.groupBy,
            platforms: props.element.platforms,
            anchor: open.anchor,
            onChange: updateDetail,
            onRemove: (id: string) => {
              removeDetail(id)
              close()
            },
            onClose: close,
          }
        : null,
  }
}
