import type { ButtonHTMLAttributes } from 'react'
import type { IconName } from '@/types/icon'

export type IconButtonVariant = 'outlined' | 'plain'

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: IconName
  /** Accessible name: icon buttons have no visible text. */
  label: string
  variant?: IconButtonVariant
  size?: number
  iconSize?: number
}
