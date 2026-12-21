import { ICONS } from '@/components/Icon/const'
import type { IconProps } from '@/components/Icon/types'

export const Icon = ({ name, size = 20 }: IconProps) => {
  const { filled, shape } = ICONS[name]

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      {shape}
    </svg>
  )
}
