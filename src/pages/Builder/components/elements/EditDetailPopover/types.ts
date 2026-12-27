import type { DetailChangeHandler } from '@/pages/Builder/components/elements/types'
import type { ElementDetail, GroupBy, Platform } from '@/pages/Builder/types'

export interface EditDetailPopoverProps {
  /** What the detail is called in this element. */
  noun: 'card' | 'column' | 'row'
  /** False when the element shows no numbers, so every metric can be chosen. */
  needsData?: boolean
  detail: ElementDetail
  groupBy: GroupBy | null
  platforms: Platform[]
  /** The ⋮ button that opened the popover. */
  anchor: HTMLElement
  onChange: DetailChangeHandler
  onRemove: (id: string) => void
  onClose: () => void
}
