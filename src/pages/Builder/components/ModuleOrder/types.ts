import type { ModuleKey } from '@/pages/Builder/types'

/** One picked module in the order list. */
export interface ModuleOrderItemView {
  key: ModuleKey
  name: string
  position: number
  isSelected: boolean
  isDragging: boolean
}

export interface ModuleOrderProps {
  items: ModuleOrderItemView[]
  onSelect: (key: ModuleKey) => void
  onRemove: (key: ModuleKey) => void
  onDragStart: (key: ModuleKey) => void
  onDragOver: (key: ModuleKey) => void
  onDragEnd: () => void
}
