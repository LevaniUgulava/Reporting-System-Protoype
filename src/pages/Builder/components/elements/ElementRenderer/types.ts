import type { ElementProps } from '@/pages/Builder/components/elements/types'

export type ElementRendererProps = Omit<ElementProps, 'data'> & {
  /** Numbers saved in a snapshot. Without them the element gets the latest ones. */
  data?: ElementProps['data']
}
