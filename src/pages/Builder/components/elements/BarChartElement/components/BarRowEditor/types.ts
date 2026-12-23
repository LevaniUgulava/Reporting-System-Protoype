import type { BarItem } from '@/pages/Builder/types'

export interface BarRowEditorProps {
  bar: BarItem
  width: string
  onLabelChange: (id: string, label: string) => void
  onValueChange: (id: string, value: string) => void
  onRemove: (id: string) => void
}
