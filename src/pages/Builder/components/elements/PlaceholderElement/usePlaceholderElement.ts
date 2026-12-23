import { ELEMENT_TYPE_LABELS } from '@/pages/Builder/const'
import type { ElementTemplate } from '@/pages/Builder/types'

export const usePlaceholderElement = (template: ElementTemplate) => ({
  typeLabel: ELEMENT_TYPE_LABELS[template.type],
})
