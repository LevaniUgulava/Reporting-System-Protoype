import { BADGE_VARIANTS } from '@/components/Badge/const'
import type { BadgeProps } from '@/components/Badge/types'
import { cn } from '@/utils/cn'

export const Badge = ({ children, variant = 'outline', dot = false }: BadgeProps) => (
  <span
    className={cn(
      'inline-flex items-center gap-1.5 rounded-full border px-[9px] py-[3px] font-mono text-[9.5px] leading-none font-bold tracking-[0.06em] whitespace-nowrap uppercase',
      BADGE_VARIANTS[variant],
    )}
  >
    {dot && <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-current" />}
    {children}
  </span>
)
