import type { ReactNode } from 'react'

export type BadgeVariant = 'outline' | 'solid' | 'soft' | 'dark' | 'neutral'

export interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  /** Small status dot before the text. */
  dot?: boolean
}
