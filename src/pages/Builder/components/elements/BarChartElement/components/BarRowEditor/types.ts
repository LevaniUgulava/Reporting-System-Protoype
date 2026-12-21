import type { ElementItem } from '@/pages/Builder/types'

export interface BarRowEditorProps {
  item: ElementItem
  width: string
  onLabelChange: (id: string, label: string) => void
  onValueChange: (id: string, value: string) => void
  onRemove: (id: string) => void
}
