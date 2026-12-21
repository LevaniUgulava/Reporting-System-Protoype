import { BUTTON_BASE, BUTTON_SIZES, BUTTON_VARIANTS } from '@/components/Button/const'
import type { ButtonProps } from '@/components/Button/types'
import { cn } from '@/utils/cn'

export const Button = ({
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  ...rest
}: ButtonProps) => (
  <button
    type={type}
    className={cn(BUTTON_BASE, BUTTON_SIZES[size], BUTTON_VARIANTS[variant], className)}
    {...rest}
  />
)
