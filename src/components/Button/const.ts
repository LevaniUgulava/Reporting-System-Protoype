import type { ButtonSize, ButtonVariant } from '@/components/Button/types'

export const BUTTON_BASE =
  'inline-flex items-center justify-center rounded-full border-2 font-bold uppercase leading-none tracking-[0.06em] whitespace-nowrap transition duration-150 ease-out disabled:cursor-not-allowed disabled:opacity-45'

export const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'border-red bg-red text-white enabled:hover:-translate-y-px enabled:hover:border-red-hover enabled:hover:bg-red-hover enabled:hover:shadow-red',
  secondary: 'border-black bg-transparent text-black enabled:hover:bg-black enabled:hover:text-white',
  dark: 'border-black bg-black text-white enabled:hover:border-gray-800 enabled:hover:bg-gray-800',
  ghost: 'border-transparent bg-transparent px-1 text-red enabled:hover:text-red-hover',
}

export const BUTTON_SIZES: Record<ButtonSize, string> = {
  sm: 'gap-[7px] px-[18px] py-[9px] text-xs',
  md: 'gap-[9px] px-[26px] py-[13px] text-[13.5px]',
}
