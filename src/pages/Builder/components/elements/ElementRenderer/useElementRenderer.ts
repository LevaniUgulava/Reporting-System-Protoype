import type { ChangeEvent } from 'react'
import { ELEMENT_TYPE_LABELS } from '@/pages/Builder/const'
import type { ElementRendererProps } from '@/pages/Builder/components/elements/ElementRenderer/types'
import { ELEMENT_MAPPER } from '@/pages/Builder/components/elements/const'
import { getElementData } from '@/pages/Builder/sampleData/utils'
import type { DataFilter } from '@/pages/Builder/types'

/** Title and purpose are edited here, the same way for every element type. */
export const useElementRenderer = ({ element, data, reportFilters, onChange }: ElementRendererProps) => ({
  data: data ?? getElementData(element, reportFilters),
  Element: ELEMENT_MAPPER[element.type],
  typeLabel: ELEMENT_TYPE_LABELS[element.type],
  /** Notes and definitions show no numbers, so they have no platforms to filter. */
  hasNumbers: element.type !== 'note' && element.type !== 'definitions',
  handleTitleChange: (event: ChangeEvent<HTMLInputElement>) =>
    onChange?.({ ...element, title: event.target.value }, 'title'),
  handlePurposeChange: (event: ChangeEvent<HTMLInputElement>) =>
    onChange?.({ ...element, purpose: event.target.value }, 'purpose'),
  changeFilters: (filters: DataFilter[]) => onChange?.({ ...element, filters }),
})
