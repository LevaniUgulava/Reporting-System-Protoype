import type { EditPopoverProps } from '@/pages/Builder/components/elements/EditPopover/types'

/** Where the popover opens, and how it works together with the ⋮ button. */
export const useEditPopover = ({ anchor, onClose }: EditPopoverProps) => {
  /** Above or below the whole edited box, so it stays visible, and in line with the ⋮ button. */
  const position = {
    /** Lets the popover follow the button when the preview scrolls. */
    contextElement: anchor,
    getBoundingClientRect: () => {
      const box = (anchor.closest('[role=group]') ?? anchor).getBoundingClientRect()
      const button = anchor.getBoundingClientRect()
      /** The button of a table column can be scrolled out of the box. */
      const left = Math.max(box.left, Math.min(button.left, box.right - button.width))
      return new DOMRect(left, box.top, button.width, box.height)
    },
  }

  return {
    virtualRef: { current: position },
    handleOpenChange: (isOpen: boolean) => {
      if (!isOpen) onClose()
    },
    /** The ⋮ button closes the popover by itself. */
    handleInteractOutside: (event: Event) => {
      if (event.target instanceof Node && anchor.contains(event.target)) event.preventDefault()
    },
    /** Back to the ⋮ button, unless the user already clicked into something else. */
    handleCloseAutoFocus: (event: Event) => {
      event.preventDefault()
      if (document.activeElement === document.body) anchor.focus({ preventScroll: true })
    },
  }
}
