import type { MouseEvent } from 'react'

export interface MoreButtonProps {
  label: string
  /** Its popover is open. */
  isOpen: boolean
  onClick: (event: MouseEvent<HTMLButtonElement>) => void
  className?: string
}
