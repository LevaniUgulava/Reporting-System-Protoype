import type { ChangeEvent } from 'react'
import { ELEMENT_TYPE_LABELS } from '@/pages/Builder/const'
import type { ElementRendererProps } from '@/pages/Builder/components/elements/ElementRenderer/types'
import { ELEMENT_MAPPER } from '@/pages/Builder/components/elements/const'

/** Title and purpose are edited here, the same way for every element type. */
export const useElementRenderer = ({ element, content, onChange }: ElementRendererProps) => ({
  Element: ELEMENT_MAPPER[element.type],
  typeLabel: ELEMENT_TYPE_LABELS[element.type],
  handleTitleChange: (event: ChangeEvent<HTMLInputElement>) =>
    onChange?.({ ...content, title: event.target.value }, 'title'),
  handlePurposeChange: (event: ChangeEvent<HTMLInputElement>) =>
    onChange?.({ ...content, purpose: event.target.value }, 'purpose'),
})
