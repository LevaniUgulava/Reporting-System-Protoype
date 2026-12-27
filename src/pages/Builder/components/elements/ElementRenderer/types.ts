import type { ElementProps } from '@/pages/Builder/components/elements/types'
import type { DataFilter } from '@/pages/Builder/types'

export type ElementRendererProps = Omit<ElementProps, 'data'> & {
  /** Numbers saved in a snapshot. Without them the element gets the latest ones. */
  data?: ElementProps['data']
  /** Filters of the whole report. */
  reportFilters: DataFilter[]
}
