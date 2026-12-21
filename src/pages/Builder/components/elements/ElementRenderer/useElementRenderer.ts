import { ELEMENT_TYPE_LABELS } from '@/pages/Builder/const'
import type { ElementTemplate } from '@/pages/Builder/types'
import { ELEMENT_MAPPER } from '@/pages/Builder/components/elements/const'

export const useElementRenderer = (element: ElementTemplate) => ({
  Element: ELEMENT_MAPPER[element.type],
  typeLabel: ELEMENT_TYPE_LABELS[element.type],
})
