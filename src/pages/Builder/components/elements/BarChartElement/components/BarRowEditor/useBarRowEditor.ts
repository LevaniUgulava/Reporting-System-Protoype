import type { ChangeEvent } from 'react'
import type { BarRowEditorProps } from '@/pages/Builder/components/elements/BarChartElement/components/BarRowEditor/types'

export const useBarRowEditor = ({ item, onLabelChange, onValueChange, onRemove }: BarRowEditorProps) => ({
  handleLabelChange: (event: ChangeEvent<HTMLInputElement>) => onLabelChange(item.id, event.target.value),
  handleValueChange: (event: ChangeEvent<HTMLInputElement>) => onValueChange(item.id, event.target.value),
  handleRemove: () => onRemove(item.id),
})
