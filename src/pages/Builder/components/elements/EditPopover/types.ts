import type { ReactNode } from 'react'

export interface EditPopoverProps {
  label: string
  /** The ⋮ button that opened the popover. It must be inside the box being edited (`role="group"`). */
  anchor: HTMLElement
  onClose: () => void
  children: ReactNode
}
