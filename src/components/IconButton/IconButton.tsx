import { Icon } from '@/components/Icon/Icon'
import { ICON_BUTTON_VARIANTS } from '@/components/IconButton/const'
import type { IconButtonProps } from '@/components/IconButton/types'
import { cn } from '@/utils/cn'

export const IconButton = ({
  icon,
  label,
  variant = 'outlined',
  size = 44,
  iconSize = 18,
  className = '',
  type = 'button',
  ...rest
}: IconButtonProps) => (
  <button
    type={type}
    aria-label={label}
    style={{ width: size, height: size }}
    className={cn(
      'flex items-center justify-center transition-colors disabled:cursor-not-allowed disabled:opacity-40',
      ICON_BUTTON_VARIANTS[variant],
      className,
    )}
    {...rest}
  >
    <Icon name={icon} size={iconSize} />
  </button>
)
