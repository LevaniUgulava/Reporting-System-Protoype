import type { LinkKind } from '@/pages/Builder/components/ShareLink/types'

/** How long the copy result is shown, in ms. */
export const COPY_STATUS_DURATION = 2000

/** Live is green, a snapshot is yellow. */
export const DOT_STYLES: Record<LinkKind, string> = {
  live: 'bg-green',
  snapshot: 'bg-yellow',
}
