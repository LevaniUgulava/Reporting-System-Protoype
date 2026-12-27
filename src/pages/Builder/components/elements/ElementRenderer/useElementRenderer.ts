import type { ChangeEvent } from 'react'
import { ELEMENT_TYPE_LABELS } from '@/pages/Builder/const'
import type { ElementRendererProps } from '@/pages/Builder/components/elements/ElementRenderer/types'
import { ELEMENT_MAPPER } from '@/pages/Builder/components/elements/const'
import { getElementData } from '@/pages/Builder/sampleData/utils'

/** Title and purpose are edited here, the same way for every element type. */
export const useElementRenderer = ({ element, data, onChange }: ElementRendererProps) => ({
  data: data ?? getElementData(element),
  Element: ELEMENT_MAPPER[element.type],
  typeLabel: ELEMENT_TYPE_LABELS[element.type],
  /** The note is the only element without metrics, so it has no platforms either. */
  hasMetrics: element.type !== 'note',
  handleTitleChange: (event: ChangeEvent<HTMLInputElement>) =>
    onChange?.({ ...element, title: event.target.value }, 'title'),
  handlePurposeChange: (event: ChangeEvent<HTMLInputElement>) =>
    onChange?.({ ...element, purpose: event.target.value }, 'purpose'),
})
