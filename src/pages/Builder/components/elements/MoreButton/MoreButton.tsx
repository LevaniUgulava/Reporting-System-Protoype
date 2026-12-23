import { MoreVertical } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { MoreButtonProps } from '@/pages/Builder/components/elements/MoreButton/types'
import { cn } from '@/utils/cn'

/** The ⋮ button that opens an edit popover. */
export const MoreButton = ({ label, isOpen, onClick, className }: MoreButtonProps) => (
  <Button
    type="button"
    variant="ghost"
    size="icon-sm"
    aria-label={label}
    aria-haspopup="dialog"
    aria-expanded={isOpen}
    onClick={onClick}
    className={cn('size-7 text-muted-foreground', className)}
  >
    <MoreVertical />
  </Button>
)
