import type { SortableListItemView, SortableListProps } from '@/pages/Builder/components/SortableList/types'

export type SortableListItemProps<K extends string> = Pick<
  SortableListProps<K>,
  'onSelect' | 'onRemove' | 'onDragStart' | 'onDragOver' | 'onDragEnd'
> & {
  item: SortableListItemView<K>
}
