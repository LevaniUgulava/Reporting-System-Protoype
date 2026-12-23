import type { ChangeEvent } from 'react'
import type { BarRowEditorProps } from '@/pages/Builder/components/elements/BarChartElement/components/BarRowEditor/types'

export const useBarRowEditor = ({ bar, onLabelChange, onValueChange, onRemove }: BarRowEditorProps) => ({
  handleLabelChange: (event: ChangeEvent<HTMLInputElement>) => onLabelChange(bar.id, event.target.value),
  handleValueChange: (event: ChangeEvent<HTMLInputElement>) => onValueChange(bar.id, event.target.value),
  handleRemove: () => onRemove(bar.id),
})
