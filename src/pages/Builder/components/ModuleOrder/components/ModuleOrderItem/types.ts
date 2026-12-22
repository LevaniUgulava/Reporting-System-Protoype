import type { ModuleOrderProps, ModuleOrderItemView } from '@/pages/Builder/components/ModuleOrder/types'

export type ModuleOrderItemProps = Omit<ModuleOrderProps, 'items'> & {
  item: ModuleOrderItemView
}
