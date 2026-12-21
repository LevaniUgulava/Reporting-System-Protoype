import { ELEMENT_TYPE_LABELS } from '@/pages/Builder/const'
import type { ElementTemplate } from '@/pages/Builder/types'

export const usePlaceholderElement = (element: ElementTemplate) => ({
  typeLabel: ELEMENT_TYPE_LABELS[element.type],
})
