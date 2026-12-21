import type { IconButtonVariant } from '@/components/IconButton/types'

export const ICON_BUTTON_VARIANTS: Record<IconButtonVariant, string> = {
  outlined: 'rounded-xl border border-border bg-white text-ink enabled:hover:border-gray-400',
  plain: 'rounded-[10px] border-none bg-transparent text-gray-700 enabled:hover:bg-gray-150',
}
