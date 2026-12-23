import type { ChangeEvent } from 'react'
import { ELEMENT_TYPE_LABELS } from '@/pages/Builder/const'
import type { ElementRendererProps } from '@/pages/Builder/components/elements/ElementRenderer/types'
import { ELEMENT_MAPPER } from '@/pages/Builder/components/elements/const'

/** Title and purpose are edited here, the same way for every element type. */
export const useElementRenderer = ({ template, element, onChange }: ElementRendererProps) => ({
  Element: ELEMENT_MAPPER[template.type],
  typeLabel: ELEMENT_TYPE_LABELS[template.type],
  handleTitleChange: (event: ChangeEvent<HTMLInputElement>) =>
    onChange?.({ ...element, title: event.target.value }, 'title'),
  handlePurposeChange: (event: ChangeEvent<HTMLInputElement>) =>
    onChange?.({ ...element, purpose: event.target.value }, 'purpose'),
})
