import { useId } from 'react'
import { LIST_DIRECTION } from '@/pages/Builder/components/SortableList/const'
import type { SortableListProps } from '@/pages/Builder/components/SortableList/types'
import { cn } from '@/utils/cn'

export const useSortableList = <K extends string>({ items, hint, emptyText, direction = 'row' }: SortableListProps<K>) => ({
  titleId: useId(),
  isEmpty: items.length === 0,
  description: items.length === 0 ? emptyText : hint,
  listClassName: cn('m-0 flex list-none gap-2 p-0', LIST_DIRECTION[direction]),
})
