import type { BadgeVariant } from '@/components/Badge/types'

export const BADGE_VARIANTS: Record<BadgeVariant, string> = {
  outline: 'border-gray-300 bg-transparent text-gray-700',
  solid: 'border-red bg-red text-white',
  soft: 'border-red-tint-2 bg-red-tint text-red-dark',
  dark: 'border-black bg-black text-white',
  neutral: 'border-gray-150 bg-gray-100 text-gray-700',
}
