import type { ReactNode } from 'react'
import type { IconName } from '@/types/icon'

export interface IconProps {
  name: IconName
  size?: number
}

export interface IconDefinition {
  /** Filled icons use fill="currentColor"; the rest are stroked outlines. */
  filled?: boolean
  shape: ReactNode
}
